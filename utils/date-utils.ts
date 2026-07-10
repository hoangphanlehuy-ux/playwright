export function formatDate(d: Date = new Date()): string {
  return d.toISOString().slice(0, 10);
}

export function nowMs(): number {
  return Date.now();
}
