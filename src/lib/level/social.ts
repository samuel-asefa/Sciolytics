/** What teammates send you: high fives and duels. One set of listeners for the whole site. */
import { useSyncExternalStore } from 'react';
import { firestoreService, type Team } from '../../services/firestoreService';
import { levelService, type Cheer, type Duel, type DuelScore } from '../../services/levelService';
import { between, toKey, todayKey } from '../days';
import { myTeams, recordDuel } from './store';

export interface TeamLive { team: Team; names: Record<string, string>; cheers: Cheer[]; duels: Duel[] }
interface Social { uid: string | null; ready: boolean; failed: boolean; teams: TeamLive[] }

let state: Social = { uid: null, ready: false, failed: false, teams: [] };
const listeners = new Set<() => void>();
const set = (patch: Partial<Social>) => { state = { ...state, ...patch }; listeners.forEach(l => l()); };
const edit = (id: string, patch: Partial<TeamLive>) => set({ teams: state.teams.map(t => (t.team.id === id ? { ...t, ...patch } : t)) });

/** Duels disappear two weeks after they're sent */
const DUEL_DAYS = 14;

export type Outcome = 'waiting' | 'theirs' | 'won' | 'lost' | 'draw';
export function outcomeOf(d: Duel, me: string): Outcome {
  const mine = d.scores[me], other = d.scores[d.from === me ? d.to : d.from];
  if (!mine) return 'waiting';
  if (!other || (!other.total && d.from === me)) return 'theirs';
  return mine.score > other.score ? 'won' : mine.score < other.score ? 'lost' : 'draw';
}

let stops: (() => void)[] = [];
/** Counts up each time, so a slow answer from an earlier visit can't add a second set of listeners */
let visit = 0;
export async function watchTeams(uid: string): Promise<void> {
  if (state.uid === uid) return;
  stopTeams();
  const mine = ++visit;
  set({ uid, ready: false, failed: false, teams: [] });
  try {
    const list = await myTeams(uid);
    if (visit !== mine) return;
    set({ ready: true, teams: list.map(team => ({ team, names: {}, cheers: [], duels: [] })) });
    for (const t of list) {
      stops.push(
        firestoreService.watchMemberNames(t, names => edit(t.id, { names })),
        levelService.watchCheers(t.id, 'to', uid, cheers => edit(t.id, { cheers: cheers.filter(c => !c.seen) })),
        levelService.watchDuels(t.id, uid, found => {
          const old = found.filter(d => between(toKey(new Date(d.at)), todayKey()) > DUEL_DAYS);
          old.forEach(d => { void levelService.dropDuel(t.id, d.id).catch(() => {}); });
          const duels = found.filter(d => !old.includes(d));
          edit(t.id, { duels });
          // A score with no questions is a duel that's only just been started
          for (const d of duels) { if (!d.scores[uid]?.total) continue; const o = outcomeOf(d, uid); if (o === 'won' || o === 'lost' || o === 'draw') recordDuel(d.id, o === 'won'); }
        }),
      );
    }
  } catch (err) {
    console.error('Could not load your teams:', err);
    if (visit === mine) set({ ready: true, failed: true });
  }
}
export function stopTeams() {
  visit++;
  stops.forEach(s => s());
  stops = [];
  if (state.uid) set({ uid: null, ready: false, failed: false, teams: [] });
}
export const nameIn = (t: Pick<TeamLive, 'names'>, uid: string) => t.names[uid] || 'A teammate';
export function useSocial() {
  return useSyncExternalStore(cb => { listeners.add(cb); return () => { listeners.delete(cb); }; }, () => state);
}
export function useWaitingDuels(): { duel: Duel; from: string }[] {
  const { teams, uid } = useSocial();
  return teams.flatMap(t => t.duels.filter(d => uid && outcomeOf(d, uid) === 'waiting').map(duel => ({ duel, from: nameIn(t, duel.from) })));
}

/** The duel being played right now, handed from the board to Rush */
export async function startDuel(d: Duel, uid: string): Promise<void> {
  await levelService.answerDuel(d.teamId, d.id, uid, { score: 0, right: 0, total: 0 });
}
export async function finishDuel(d: Duel, uid: string, score: DuelScore): Promise<Outcome> {
  if (score.total) await levelService.answerDuel(d.teamId, d.id, uid, score);
  return outcomeOf({ ...d, scores: { ...d.scores, [uid]: score } }, uid);
}
