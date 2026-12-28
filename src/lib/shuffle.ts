/** Fisher–Yates: an unbiased shuffle (sort(() => Math.random() - 0.5) is skewed). Returns a new list. */
export function shuffle<T>(list: readonly T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Several questions can test the same fact. Goes through every other fact before coming back to one. */
export function spread<T extends { id: string; event: string; group?: number }>(list: readonly T[]): T[] {
  const seen = new Map<string, number>();
  const turn = new Map<T, number>();
  for (const x of list) {
    const key = x.group === undefined ? x.id : `${x.event}:${x.group}`, n = seen.get(key) ?? 0;
    seen.set(key, n + 1);
    turn.set(x, n);
  }
  return [...list].sort((a, b) => turn.get(a)! - turn.get(b)!);
}
