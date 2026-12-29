/** Days as YYYY-MM-DD in the reader's own time zone, so an evening counts as that evening. */

export function toKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function fromKey(k: string): Date {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d);
}
export function addDays(d: Date, n: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}
export const todayKey = () => toKey(new Date());
export const shift = (key: string, n: number) => toKey(addDays(fromKey(key), n));
/** The Monday that starts this day's week */
export function weekOf(key: string): string {
  const d = fromKey(key);
  return toKey(addDays(d, -((d.getDay() + 6) % 7)));
}
/** Whole days from a to b */
export const between = (a: string, b: string) => Math.round((fromKey(b).getTime() - fromKey(a).getTime()) / 86400000);
