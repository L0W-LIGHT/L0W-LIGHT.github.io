"""Synthetic reconciliation monitoring example; Python 3, standard library only."""
from dataclasses import dataclass

@dataclass(frozen=True)
class Event:
    connector: str
    order: str
    at: int
    state: str  # uncertain, retry, reconciled

def snapshot(events, connectors, now):
    # Sort by event time. An order is uniquely scoped to a connector.
    pending, finished = {}, set()
    for e in sorted(events, key=lambda event: event.at):
        if e.at > now:
            continue
        key = e.connector, e.order
        if e.state == "reconciled":
            pending.pop(key, None)
            finished.add(key)
        elif e.state in {"uncertain", "retry"} and key not in finished:
            pending.setdefault(key, e.at)
    return {
        c: (len(ages), max(ages, default=0))
        for c in connectors
        for ages in [[now - start for (connector, _), start in pending.items()
                      if connector == c]]
    }

def expose(metrics):
    lines = ["# TYPE reconciliation_pending_orders gauge",
             "# TYPE reconciliation_oldest_pending_seconds gauge"]
    for c, (count, age) in sorted(metrics.items()):
        lines += [f'reconciliation_pending_orders{{connector="{c}"}} {count}',
                  f'reconciliation_oldest_pending_seconds{{connector="{c}"}} {age}']
    return "\n".join(lines)

if __name__ == "__main__":
    connectors = ["adapter_a", "adapter_b"]
    data = [Event("adapter_b", "2", 0, "uncertain"),
            Event("adapter_b", "2", 60, "retry"),
            Event("adapter_b", "2", 180, "retry"),
            Event("adapter_a", "1", 650, "uncertain")]
    assert snapshot(data, connectors, 720) == {"adapter_a":(1,70), "adapter_b":(1,720)}
    print("During degradation:", snapshot(data, connectors, 720))
    print(expose(snapshot(data, connectors, 720)))
    data.append(Event("adapter_b", "2", 750, "reconciled"))
    assert snapshot(data, connectors, 780) == {"adapter_a":(1,130), "adapter_b":(0,0)}
    print("After reconciliation:", snapshot(data, connectors, 780))
    data.append(Event("adapter_b", "2", 780, "retry"))
    assert snapshot(data, connectors, 800)["adapter_b"] == (0,0)
    assert snapshot([], connectors, 800) == {"adapter_a":(0,0), "adapter_b":(0,0)}
    assert snapshot(reversed(data), connectors, 720)["adapter_b"] == (1,720)
    print("5/5 scenario assertions passed.")
