/** Five weekly leagues. You move up by reaching a week's target, and you never drop. */
import { shift, weekOf } from '../days.ts';
import { weekXp, type Days } from './engine.ts';

export interface League { tier: number; name: string; color: string; dark: string; /** XP in one week to move up. The top league has none. */ target: number }
export const LEAGUES: League[] = ([
  ['Bronze', '#d58b5b', '#9a5429', 250],
  ['Silver', '#a9b6c6', '#6b7a8f', 500],
  ['Gold', '#f2b632', '#b67a0b', 800],
  ['Platinum', '#58b8b0', '#27766f', 1200],
  ['Diamond', '#58a8ee', '#2769b0', 0],
] as [string, string, string, number][]).map(([name, color, dark, target], tier) => ({ tier, name, color, dark, target }));
const TOP = LEAGUES.length - 1;

export function leagueOf(days: Days, today: string): { league: League; week: string; xp: number; moves: boolean } {
  const week = weekOf(today);
  const first = Object.keys(days).filter(k => days[k].xp > 0).sort()[0];
  let tier = 0;
  if (first) for (let w = weekOf(first); w < week; w = shift(w, 7)) if (tier < TOP && weekXp(days, w) >= LEAGUES[tier].target) tier++;
  const xp = weekXp(days, week);
  return { league: LEAGUES[tier], week, xp, moves: tier < TOP && xp >= LEAGUES[tier].target };
}
