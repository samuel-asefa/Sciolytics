/** Three small goals a day and one for the week. Everyone gets their own set, and it doesn't change during the day. */
import { shift, weekOf } from '../days.ts';
import { studied, type Day, type Days } from './engine.ts';

export interface Quest { id: string; text: string; need: number; xp: number; of: (d: Day) => number; to: string; go: string; art: 'questions' | 'rush' | 'cards' | 'chart' | 'medal' | 'wiki' | 'calendar' | 'planner' }

const Q = (id: string, text: string, need: number, xp: number, of: Quest['of'], to: string, go: string, art: Quest['art']): Quest => ({ id, text, need, xp, of, to, go, art });
const PRACTICE = '/practice';

const WARM: Quest[] = [
  Q('answer', 'Answer 15 questions', 15, 30, d => d.answered, PRACTICE, 'Practice', 'questions'),
  Q('right', 'Get 10 questions right', 10, 30, d => d.correct, PRACTICE, 'Practice', 'questions'),
  Q('more', 'Answer 25 questions', 25, 40, d => d.answered, PRACTICE, 'Practice', 'questions'),
];
const SKILL: Quest[] = [
  Q('row', 'Get 5 right in a row', 5, 35, d => d.run, PRACTICE, 'Practice', 'chart'),
  Q('hard', 'Get 3 hard questions right', 3, 40, d => d.hard, PRACTICE, 'Practice', 'medal'),
  Q('mix', 'Practice 2 different events', 2, 35, d => d.events.length, PRACTICE, 'Practice', 'wiki'),
];
const FIX = Q('fix', 'Get 2 right that you missed before', 2, 40, d => d.fixed, '/analytics', 'See misses', 'chart');
const VARY: Quest[] = [
  Q('cards', 'Review 15 flashcards', 15, 30, d => d.cards, '/flashcards', 'Review', 'cards'),
  Q('rush', 'Finish a Question Rush', 1, 30, d => d.rush, '/rush', 'Play', 'rush'),
  Q('stars', 'Earn 2 stars in one Rush', 2, 40, d => d.stars, '/rush', 'Play', 'rush'),
];
/** For finishing all three */
export const ALL_XP = 50;

/** Same number for the same words, every time */
export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
  return h >>> 0;
}

export function questsOf(uid: string, day: string, days: Days): Quest[] {
  const pick = <T,>(list: T[], salt: string) => list[hash(`${uid}|${day}|${salt}`) % list.length];
  // Only with enough misses from earlier days to work on, so it's never impossible
  let misses = 0;
  for (const [k, d] of Object.entries(days)) if (k < day) misses += d.answered - d.correct - d.fixed;
  return [pick(WARM, 'a'), pick(misses >= 8 ? [...SKILL, FIX] : SKILL, 'b'), pick(VARY, 'c')];
}

export interface WeekQuest { id: 'week'; text: string; need: number; xp: number; have: number; done: boolean }
export function weekQuestOf(uid: string, today: string, days: Days): WeekQuest {
  const week = weekOf(today);
  const list = Array.from({ length: 7 }, (_, i) => days[shift(week, i)]).filter((d): d is Day => !!d);
  const sum = (f: (d: Day) => number) => list.reduce((n, d) => n + f(d), 0);
  const kinds: [string, number, number][] = [
    ['Study on 5 different days this week', 5, list.filter(studied).length],
    ['Get 75 questions right this week', 75, sum(d => d.correct)],
    ['Practice 4 different events this week', 4, new Set(list.flatMap(d => d.events)).size],
    ['Finish 8 daily quests this week', 8, sum(d => d.quests.filter(q => q !== 'all' && q !== 'week' && q !== 'team').length)],
  ];
  const [text, need, have] = kinds[hash(`${uid}|${week}`) % kinds.length];
  const done = list.some(d => d.quests.includes('week'));
  return { id: 'week', text, need, xp: 120, have: done ? need : Math.min(need, have), done };
}
