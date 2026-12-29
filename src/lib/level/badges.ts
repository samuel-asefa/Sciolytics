/** Badges come in families. Each has four metals, and every one is worked out from the days you studied. */
import type { Day, Days, Streak } from './engine.ts';

export type BadgeArt = 'flame' | 'check' | 'anvil' | 'loop' | 'compass' | 'cards' | 'bolt' | 'chain' | 'scroll' | 'glider' | 'gem' | 'hands' | 'swords' | 'target' | 'pie' | 'mole' | 'finch' | 'moon' | 'globe' | 'party';
import { LEAGUES } from './league.ts';

export const METALS = ['Bronze', 'Silver', 'Gold', 'Platinum'] as const;

export interface Facts { all: Day; days: Days; streak: Streak; tier: number; sweeps: number }
export interface Family { id: string; name: string; art: BadgeArt; steps: [number, number, number, number]; text: (n: string) => string; have: (f: Facts) => number }

export const FAMILIES: Family[] = [
  { id: 'streak', name: 'Streak', art: 'flame', steps: [3, 7, 30, 100], text: n => `Study ${n} days in a row`, have: f => f.streak.best },
  { id: 'right', name: 'Right answers', art: 'check', steps: [50, 250, 1000, 5000], text: n => `Get ${n} questions right`, have: f => f.all.correct },
  { id: 'hard', name: 'Hard questions', art: 'anvil', steps: [10, 50, 250, 1000], text: n => `Get ${n} hard questions right`, have: f => f.all.hard },
  { id: 'fixed', name: 'Comeback', art: 'loop', steps: [5, 25, 100, 400], text: n => `Get ${n} right that you once missed`, have: f => f.all.fixed },
  { id: 'row', name: 'In a row', art: 'chain', steps: [10, 20, 35, 60], text: n => `Get ${n} right in a row in one day`, have: f => f.all.run },
  { id: 'events', name: 'All-rounder', art: 'compass', steps: [3, 8, 15, 22], text: n => `Practice ${n} different events`, have: f => f.all.events.length },
  { id: 'cards', name: 'Flashcards', art: 'cards', steps: [50, 300, 1500, 5000], text: n => `Review ${n} flashcards`, have: f => f.all.cards },
  { id: 'rush', name: 'Three stars', art: 'bolt', steps: [1, 5, 20, 60], text: n => (n === '1' ? 'Finish a Rush with three stars' : `Finish ${n} Rushes with three stars`), have: f => f.all.three },
  { id: 'quests', name: 'Quests', art: 'scroll', steps: [1, 7, 30, 120], text: n => (n === '1' ? 'Finish all three quests in a day' : `Finish all three quests on ${n} days`), have: f => f.sweeps },
  { id: 'builds', name: 'Builder', art: 'glider', steps: [1, 10, 50, 150], text: n => (n === '1' ? 'Log a build event run' : `Log ${n} build event runs`), have: f => f.all.builds },
  { id: 'league', name: 'League', art: 'gem', steps: [2, 3, 4, 5], text: n => `Reach the ${LEAGUES[Number(n) - 1].name} league`, have: f => f.tier + 1 },
  { id: 'cheers', name: 'High fives', art: 'hands', steps: [1, 10, 50, 200], text: n => (n === '1' ? 'Send a teammate a high five' : `Send ${n} high fives`), have: f => f.all.cheers },
  { id: 'wins', name: 'Duels', art: 'swords', steps: [1, 5, 20, 60], text: n => (n === '1' ? 'Win a Rush duel' : `Win ${n} Rush duels`), have: f => f.all.wins },
  { id: 'perfect', name: 'Perfect test', art: 'target', steps: [1, 5, 20, 60], text: n => (n === '1' ? 'Ace a test of 10 or more questions' : `Ace ${n} tests of 10 or more questions`), have: f => f.all.perfect },
];

/** One day a year each */
export interface Special { id: string; name: string; art: BadgeArt; on: string; text: string }
export const SPECIALS: Special[] = [
  { id: 'pi', name: 'Pi Day', art: 'pie', on: '03-14', text: 'Study on March 14' },
  { id: 'darwin', name: 'Darwin Day', art: 'finch', on: '02-12', text: 'Study on February 12, Darwin’s birthday' },
  { id: 'earth', name: 'Earth Day', art: 'globe', on: '04-22', text: 'Study on April 22' },
  { id: 'moon', name: 'Moon landing', art: 'moon', on: '07-20', text: 'Study on July 20, the day of the first Moon landing' },
  { id: 'mole', name: 'Mole Day', art: 'mole', on: '10-23', text: 'Study on October 23, for 6.02 × 10²³' },
  { id: 'year', name: 'New Year', art: 'party', on: '01-01', text: 'Study on New Year’s Day' },
];

export interface Badge { id: string; family: string; name: string; art: BadgeArt; metal: 0 | 1 | 2 | 3 | null; text: string; need: number; have: number; got: boolean }

export function badgesOf(f: Facts): Badge[] {
  const out: Badge[] = [];
  for (const fam of FAMILIES) {
    const have = fam.have(f);
    fam.steps.forEach((need, i) => out.push({ id: `${fam.id}-${i + 1}`, family: fam.id, name: fam.name, art: fam.art, metal: i as 0, text: fam.text(need.toLocaleString('en-US')), need, have: Math.min(have, need), got: have >= need }));
  }
  const active = Object.keys(f.days).filter(k => f.days[k].xp > 0);
  for (const s of SPECIALS) {
    const got = active.some(k => k.endsWith(s.on));
    out.push({ id: s.id, family: s.id, name: s.name, art: s.art, metal: null, text: s.text, need: 1, have: got ? 1 : 0, got });
  }
  return out;
}
export const badgeTitle = (b: Pick<Badge, 'name' | 'metal'>) => (b.metal === null ? b.name : `${b.name}: ${METALS[b.metal]}`);
/** The next one to go for: closest to done, among the ones already started */
export function nearest(badges: Badge[], n = 3): Badge[] {
  const next = new Map<string, Badge>();
  for (const b of badges) if (!b.got && b.metal !== null && !next.has(b.family)) next.set(b.family, b);
  return [...next.values()].sort((a, b) => b.have / b.need - a.have / a.need || a.need - b.need).slice(0, n);
}
