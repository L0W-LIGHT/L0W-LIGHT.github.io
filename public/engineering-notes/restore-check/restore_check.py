"""Synthetic restore gate: compare eligible recording rows with restored bytes.

Run: python restore_check.py
Tests: python restore_check.py --test
No credentials, real recordings, or external services.
"""
import hashlib
import json
import sys
import unittest

def fingerprint(blob: bytes) -> str:
    return hashlib.sha256(blob).hexdigest()

def verify(rows, objects):
    """Rows come from a single restore point; objects map IDs to byte strings.
    Retention decisions must come from a trusted policy snapshot, not this check.
    Never restore or delete objects here.
    """
    issues = []
    excluded = 0
    checked = 0
    seen = set()
    for row in rows:
        key = row["key"]
        if key in seen:
            issues.append({"key": key, "reason": "duplicate metadata key"})
            continue
        seen.add(key)
        if row["retention"] == "excluded":
            excluded += 1
            if key in objects:
                issues.append({"key": key, "reason": "excluded object present"})
            continue
        if row["retention"] != "retain":
            issues.append({"key": key, "reason": "unknown retention state"})
            continue
        checked += 1
        if key not in objects:
            issues.append({"key": key, "reason": "missing object"})
        elif len(objects[key]) != row["size"]:
            issues.append({"key": key, "reason": "size mismatch"})
        elif fingerprint(objects[key]) != row["sha256"]:
            issues.append({"key": key, "reason": "checksum mismatch"})
    for key in sorted(set(objects) - seen):
        issues.append({"key": key, "reason": "object missing metadata"})
    return {"status": "FAIL" if issues else "PASS", "checked": checked,
            "excluded": excluded, "issues": issues}

def record(key, data, retention="retain"):
    return {"key": key, "size": len(data), "sha256": fingerprint(data),
            "retention": retention}

def demo():
    rows = [record("call-a", b"abc"), record("call-b", b"xyz"),
            record("call-c", b"123"), record("expired", b"old", "excluded")]
    objects = {"call-a": b"abc", "call-c": b"124"}
    result = verify(rows, objects)
    print(json.dumps(result, indent=2))
    return int(result["status"] == "FAIL")

class RestoreTests(unittest.TestCase):
    def test_valid(self):
        self.assertEqual(verify([record("x", b"a")], {"x": b"a"})["status"], "PASS")
    def test_missing(self):
        self.assertEqual(verify([record("x", b"a")], {})["issues"][0]["reason"], "missing object")
    def test_corrupt_same_size(self):
        self.assertEqual(verify([record("x", b"a")], {"x": b"b"})["issues"][0]["reason"], "checksum mismatch")
    def test_wrong_size(self):
        self.assertEqual(verify([record("x", b"a")], {"x": b"ab"})["issues"][0]["reason"], "size mismatch")
    def test_excluded_absent(self):
        self.assertEqual(verify([record("x", b"a", "excluded")], {})["status"], "PASS")
    def test_excluded_present(self):
        self.assertEqual(verify([record("x", b"a", "excluded")], {"x": b"a"})["status"], "FAIL")
    def test_orphan(self):
        self.assertEqual(verify([], {"x": b"a"})["status"], "FAIL")
    def test_duplicate(self):
        row = record("x", b"a")
        self.assertEqual(verify([row, row], {"x": b"a"})["status"], "FAIL")
    def test_unknown_retention(self):
        self.assertEqual(verify([record("x", b"a", "unknown")], {})["status"], "FAIL")

if __name__ == "__main__":
    if "--test" in sys.argv:
        unittest.main(argv=[sys.argv[0]], verbosity=2)
    else:
        sys.exit(demo())
