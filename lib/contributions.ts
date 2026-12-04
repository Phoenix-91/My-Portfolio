export interface Contribution { date: string; count: number; level: number }

export function parseContributions(value: unknown): Contribution[] {
  const days = (value as { contributions?: unknown } | null)?.contributions;
  if (!Array.isArray(days) || days.length === 0) throw new Error('Missing contribution data');
  const seen = new Set<string>();
  for (const day of days) {
    if (!day || typeof day.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day.date) ||
      !Number.isFinite(Date.parse(day.date)) || !Number.isInteger(day.count) || day.count < 0 ||
      !Number.isInteger(day.level) || day.level < 0 || day.level > 4 || seen.has(day.date)) {
      throw new Error('Invalid contribution data');
    }
    seen.add(day.date);
  }
  return [...days].sort((a, b) => a.date.localeCompare(b.date));
}
