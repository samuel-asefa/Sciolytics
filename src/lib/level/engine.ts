/**
 * The rules behind XP, levels and streaks. Everything here is a plain function of what was studied on
 * which day, so it can be tested without a browser (npm run level) and rebuilt from past answers.
 */
import { shift } from '../days.ts';
import { MAX_LEVEL } from './elements.ts';

/** What happened on one day. Numbers add up, `run`, `best` and `stars` keep the highest. */
export interface Day {
  xp: number;
  answered: number;
  correct: number;
  hard: number;
  /** Right now, wrong last time */
  fixed: number;
  /** Answers to self-written and community tests that earned XP */
  own: number;
  cards: number;
  rush: number;
  /** Rushes that ended with three stars */
  three: number;
  builds: number;
  tasks: number;
  /** Tests of ten or more questions with nothing wrong */
  perfect: number;
  cheers: number;
  duels: number;
  wins: number;
  /** Most right answers in a row */
  run: number;
  best: number;
  stars: number;
  events: string[];
  /** Finished quests: a quest id, 'all', 'week' or 'team' */
  quests: string[];
}
export type Days = Record<string, Day>;
export type Sum = 'xp' | 'answered' | 'correct' | 'hard' | 'fixed' | 'own' | 'cards' | 'rush' | 'three' | 'builds' | 'tasks' | 'perfect' | 'cheers' | 'duels' | 'wins';
export type Peak = 'run' | 'best' | 'stars';
export type Delta = Partial<Record<Sum | Peak, number>> & { events?: string[]; quests?: string[] };

export const SUMS: Sum[] = ['xp', 'answered', 'correct', 'hard', 'fixed', 'own', 'cards', 'rush', 'three', 'builds', 'tasks', 'perfect', 'cheers', 'duels', 'wins'];
export const PEAKS: Peak[] = ['run', 'best', 'stars'];

export const emptyDay = (): Day => ({ xp: 0, answered: 0, correct: 0, hard: 0, fixed: 0, own: 0, cards: 0, rush: 0, three: 0, builds: 0, tasks: 0, perfect: 0, cheers: 0, duels: 0, wins: 0, run: 0, best: 0, stars: 0, events: [], quests: [] });

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.round(v) : 0);
const words = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
/** Reads a saved day, whatever shape it's in */
export function readDay(raw: unknown): Day {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>, d = emptyDay();
  for (const k of [...SUMS, ...PEAKS]) d[k] = num(r[k]);
  d.events = words(r.events); d.quests = words(r.quests);
  return d;
}

export function addTo(day: Day | undefined, delta: Delta): Day {
  const d = day ? { ...day } : emptyDay();
  for (const k of SUMS) d[k] += delta[k] ?? 0;
  for (const k of PEAKS) d[k] = Math.max(d[k], delta[k] ?? 0);
  if (delta.events) d.events = [...new Set([...d.events, ...delta.events])];
  if (delta.quests) d.quests = [...new Set([...d.quests, ...delta.quests])];
  return d;
}
export function join(a: Delta, b: Delta): Delta {
  const out: Delta = { ...a };
  for (const k of SUMS) if (b[k]) out[k] = (a[k] ?? 0) + b[k]!;
  for (const k of PEAKS) if (b[k]) out[k] = Math.max(a[k] ?? 0, b[k]!);
  if (b.events) out.events = [...new Set([...(a.events ?? []), ...b.events])];
  if (b.quests) out.quests = [...new Set([...(a.quests ?? []), ...b.quests])];
  return out;
}

// ── XP ──
export const XP = {
  Easy: 8, Medium: 12, Hard: 16,
  /** A wrong answer to something new */
  tried: 1,
  /** Right again on a later day */
  again: 3,
  /** A right answer while going fast and missing most of them */
  guess: 2,
  /** On top, for getting something you missed before */
  comeback: 4,
  /** A right answer on a self-written or community test */
  own: 4,
  card: 2, build: 15, task: 10, star: 10, perfect: 40, cheer: 5, duel: 15, win: 25,
} as const;
/** How many of each count in a day */
export const LIMIT = { own: 25, cards: 60, builds: 5, tasks: 4, rush: 10, perfect: 3, cheers: 5, duels: 5 } as const;
/** Past this much in a day, everything counts half… */
export const HALF_AFTER = 1000;
/** …and this is where the day is full */
export const DAY_CAP = 1500;

/** What someone's record with a question was before this answer */
export type Before = 'new' | 'missed' | 'right' | 'today';
export type Act =
  | { kind: 'answer'; right: boolean; difficulty: string; event: string; before: Before; row: number; own?: boolean; quick?: boolean; guessing?: boolean; rush?: boolean }
  | { kind: 'card' }
  | { kind: 'rush'; stars: number; score: number; earned: number }
  | { kind: 'build' }
  | { kind: 'task' }
  | { kind: 'perfect' }
  | { kind: 'cheer' }
  | { kind: 'duel'; won: boolean }
  | { kind: 'quest'; id: string; xp: number };

/** What an answer is worth before the day's limits */
export function worth(a: Extract<Act, { kind: 'answer' }>): number {
  if (a.quick) return 0;
  if (a.own) return a.right ? XP.own : 0;
  if (a.guessing) return a.right && a.before !== 'today' ? XP.guess : 0;
  if (!a.right) return a.before === 'new' && !a.rush ? XP.tried : 0;
  if (a.before === 'today') return 0;
  if (a.before === 'right') return XP.again;
  return (XP[a.difficulty as 'Easy'] ?? XP.Medium) + (a.before === 'missed' ? XP.comeback : 0);
}

/** Fits a gain into what's left of the day */
export function fit(dayXp: number, xp: number): number {
  if (xp <= 0) return 0;
  const full = Math.min(xp, Math.max(0, HALF_AFTER - dayXp));
  const rest = Math.ceil((xp - full) / 2);
  return Math.max(0, Math.min(full + rest, DAY_CAP - dayXp));
}

/** Turns one thing you did into what it adds to the day */
export function earn(day: Day | undefined, act: Act): Delta {
  const d = day ?? emptyDay();
  const gain = (xp: number, rest: Delta): Delta => { const x = fit(d.xp, xp); return x ? { xp: x, ...rest } : rest; };
  switch (act.kind) {
    case 'answer': {
      const full = act.own && d.own >= LIMIT.own ? 0 : worth(act);
      const rest: Delta = { answered: 1, events: [act.event] };
      if (act.right) {
        rest.correct = 1;
        rest.run = act.row;
        if (!act.own && act.difficulty === 'Hard' && act.before !== 'today') rest.hard = 1;
        if (!act.own && act.before === 'missed') rest.fixed = 1;
      }
      if (act.own && full) rest.own = 1;
      // A Rush pays out when it ends
      return act.rush ? rest : gain(full, rest);
    }
    case 'card': return gain(d.cards < LIMIT.cards ? XP.card : 0, { cards: 1 });
    case 'rush': return gain(act.stars && d.rush < LIMIT.rush ? act.earned + act.stars * XP.star : 0, { rush: 1, three: act.stars === 3 ? 1 : 0, stars: act.stars, best: act.score });
    case 'build': return gain(d.builds < LIMIT.builds ? XP.build : 0, { builds: 1 });
    case 'task': return gain(d.tasks < LIMIT.tasks ? XP.task : 0, { tasks: 1 });
    case 'perfect': return gain(d.perfect < LIMIT.perfect ? XP.perfect : 0, { perfect: 1 });
    case 'cheer': return gain(d.cheers < LIMIT.cheers ? XP.cheer : 0, { cheers: 1 });
    case 'duel': return gain(d.duels < LIMIT.duels ? XP.duel + (act.won ? XP.win : 0) : 0, { duels: 1, wins: act.won ? 1 : 0 });
    case 'quest': return d.quests.includes(act.id) ? {} : gain(act.xp, { quests: [act.id] });
  }
}

// ── Levels ──
/** XP to go from this level to the next. Early ones take minutes, the last ones a few days. */
export const costOf = (level: number) => 60 + 14 * (level - 1);
export const xpAt = (level: number) => 60 * (level - 1) + 7 * (level - 1) * (level - 2);
export interface Level { level: number; into: number; need: number; left: number; share: number }
export function levelOf(xp: number): Level {
  let level = 1;
  while (level < MAX_LEVEL && xp >= xpAt(level + 1)) level++;
  const into = xp - xpAt(level), need = costOf(level);
  return level === MAX_LEVEL ? { level, into, need, left: 0, share: 1 } : { level, into, need, left: need - into, share: into / need };
}

export function totals(days: Days): Day {
  let t = emptyDay();
  for (const d of Object.values(days)) t = addTo(t, d);
  return t;
}
export const xpOf = (days: Days) => Object.values(days).reduce((n, d) => n + d.xp, 0);
export function weekXp(days: Days, week: string): number {
  let n = 0;
  for (let i = 0; i < 7; i++) n += days[shift(week, i)]?.xp ?? 0;
  return n;
}

// ── Streak ──
/** High fives and duels a teammate finishes pay XP, but only your own work makes it a study day */
export const studied = (d?: Day) => !!d && (d.answered > 0 || d.cards > 0 || d.builds > 0 || d.tasks > 0);
export const MOST_FREEZES = 2;
export interface Streak { now: number; best: number; freezes: number; frozen: Set<string>; today: boolean }
/** Days in a row. Every seventh earns a freeze, and a freeze covers a missed day by itself. */
export function streakOf(days: Days, today: string): Streak {
  const first = Object.keys(days).filter(k => k <= today && studied(days[k])).sort()[0];
  const s: Streak = { now: 0, best: 0, freezes: 0, frozen: new Set(), today: studied(days[today]) };
  if (!first) return s;
  for (let k = first; k <= today; k = shift(k, 1)) {
    if (studied(days[k])) {
      s.now++;
      s.best = Math.max(s.best, s.now);
      if (s.now % 7 === 0 && s.freezes < MOST_FREEZES) s.freezes++;
    } else if (k === today) break;
    else if (s.now && s.freezes) { s.freezes--; s.frozen.add(k); }
    else s.now = 0;
  }
  return s;
}

// ── Rebuilding from past answers ──
export interface Past { id: string; event: string; difficulty: string; right: boolean; at: number; day: string }
export interface Known { right: string | null; missed: boolean }
export function beforeOf(k: Known | undefined, day: string): Before {
  if (!k) return 'new';
  if (k.right) return k.right === day ? 'today' : k.missed ? 'missed' : 'right';
  return 'missed';
}
export function learn(known: Map<string, Known>, id: string, right: boolean, day: string) {
  const k = known.get(id);
  known.set(id, right ? { right: day, missed: false } : { right: k?.right ?? null, missed: true });
}
export interface Try { right: boolean; seconds?: number }
/** Mostly wrong and faster than anyone reads. Slow and mostly wrong is just a hard event. */
export function isGuessing(recent: Try[]): boolean {
  const last = recent.slice(-30);
  if (last.length < 10 || last.some(t => t.seconds === undefined)) return false;
  const seconds = last.map(t => t.seconds!).sort((a, b) => a - b);
  return last.filter(t => t.right).length / last.length < 0.36 && seconds[Math.floor(seconds.length / 2)] < 15;
}
/** Oldest first */
export function replay(past: Past[]): { days: Days; known: Map<string, Known> } {
  const days: Days = {}, known = new Map<string, Known>();
  let row = 0, last = '';
  for (const a of past) {
    if (a.day !== last) { row = 0; last = a.day; }
    row = a.right ? row + 1 : 0;
    const act: Act = { kind: 'answer', right: a.right, difficulty: a.difficulty, event: a.event, before: beforeOf(known.get(a.id), a.day), row };
    days[a.day] = addTo(days[a.day], earn(days[a.day], act));
    learn(known, a.id, a.right, a.day);
  }
  return { days, known };
}
