/** What a list of logged runs says: likely score on the day, chance of a goal, where points go. */
import type { BuildTool, FlightLog, Run, Score } from './types';

/** Runs the outlook looks back over */
export const RECENT = 10;
/** Fewer than this and there's nothing to say */
export const ENOUGH = 3;

/** Same numbers every time, so the page doesn't flicker between visits */
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Many made-up tournament days. Each official try is one of your recent runs picked at random,
 * then the tries become one score the way the rules say. Sorted worst to best.
 */
export function days(tool: BuildTool, scores: number[], count = 4000): number[] {
  const recent = scores.slice(-RECENT);
  if (!recent.length) return [];
  const sign = tool.better === 'high' ? 1 : -1;
  const rand = random(recent.length * 7919 + 13);
  const out = Array.from({ length: count }, () => {
    const tries = Array.from({ length: tool.tries }, () => recent[Math.floor(rand() * recent.length)]).sort((a, b) => sign * (b - a));
    return tool.counts === 'top3' ? tries.slice(0, 3).reduce((a, x) => a + x, 0) : tries[0];
  });
  return out.sort((a, b) => sign * (a - b));
}

export interface Outlook { bad: number; mid: number; good: number; from: number }

/** A bad, usual and good day. Four days in five land between bad and good. */
export function outlook(tool: BuildTool, scores: number[]): Outlook | null {
  if (scores.length < ENOUGH) return null;
  const d = days(tool, scores);
  const at = (p: number) => d[Math.min(d.length - 1, Math.floor(p * d.length))];
  return { bad: at(0.1), mid: at(0.5), good: at(0.9), from: Math.min(RECENT, scores.length) };
}

/** Share of days that reach the goal, 0 to 1. Kept off 0 and 1, because ten runs can't prove either. */
export function chanceOf(tool: BuildTool, scores: number[], goal: number): number {
  const d = days(tool, scores);
  if (!d.length) return 0;
  const made = d.filter(x => (tool.better === 'high' ? x >= goal : x <= goal)).length / d.length;
  return Math.max(0.05, Math.min(0.95, made));
}

export const mean = (xs: number[]) => xs.reduce((a, x) => a + x, 0) / (xs.length || 1);

/** How much the last five runs beat the five before, in score. Positive is better. */
export function trend(tool: BuildTool, scores: number[]): number | null {
  if (scores.length < 6) return null;
  const half = Math.min(5, Math.floor(scores.length / 2));
  const now = mean(scores.slice(-half)), before = mean(scores.slice(-2 * half, -half));
  return (tool.better === 'high' ? 1 : -1) * (now - before);
}

export interface Leak { id: string; label: string; lost: number }

/** Average points left behind per run, by part of the score, most first */
export function leaks(scored: Score[]): Leak[] {
  const recent = scored.slice(-RECENT);
  const by = new Map<string, Leak>();
  for (const s of recent) {
    for (const p of s.parts) {
      if (p.lost === undefined) continue;
      const l = by.get(p.id) ?? { id: p.id, label: p.label, lost: 0 };
      l.lost += p.lost / recent.length;
      by.set(p.id, l);
    }
  }
  return [...by.values()].filter(l => l.lost > 0.05).sort((a, b) => b.lost - a.lost);
}

const filled = (run: Run, id: string) => run.v[id] !== null && run.v[id] !== undefined;
/** Whether one flight has everything the rules want written down */
export const logged = (log: FlightLog, run: Run) =>
  log.required.every(any => any.some(id => filled(run, id))) && log.choose.from.filter(id => filled(run, id)).length >= log.choose.count;

/** Spreadsheet text. Quotes anything that needs it, and stops a cell from being read as a formula. */
export function toCsv(rows: (string | number)[][]): string {
  const cell = (x: string | number) => {
    const s = typeof x === 'string' && /^[=+\-@\t]/.test(x) ? `'${x}` : String(x);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return rows.map(r => r.map(cell).join(',')).join('\r\n');
}
