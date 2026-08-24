let pending: string | null = null;

export function setPendingScroll(id: string) {
  pending = id;
}

export function consumePendingScroll() {
  const id = pending;
  pending = null;
  return id;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}