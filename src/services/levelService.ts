/**
 * Reads and writes for levels, team boards, leagues, high fives and duels.
 *
 * users/{uid}/level/y2026      what was studied on each day of that year (private)
 * users/{uid}/level/me         badges, choices and how they appear in the leagues (private)
 * teams/{id}/scores/{uid}      weekly XP, level and streak, for people who joined their team's board
 * teams/{id}/cheers/{id}       one high five per pair per day
 * teams/{id}/duels/{id}        two people, the same Rush questions
 * boards/{week_tier}/people/{pid}  the public leagues: name, school, level and XP, for people who joined. `pid` is random.
 * boardIds/{pid}               which account a pid belongs to. Only that account can read it. Deleting it takes them off for good.
 */
import {
  arrayUnion, collection, deleteDoc, deleteField, doc, getCountFromServer, getDoc, getDocs, getDocsFromServer, increment, limit, orderBy, query,
  serverTimestamp, setDoc, Timestamp, updateDoc, where, writeBatch,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { shift } from '../lib/days';
import { watchQuery } from '../lib/live';
import { PEAKS, readDay, SUMS, type Days, type Delta } from '../lib/level/engine';
import type { Shown } from '../lib/level/names';

/** `name` is missing on accounts that joined when the leagues used made-up names. They're asked again. */
export interface BoardMe extends Partial<Shown> { pid: string; on: boolean; /** Boards this account still has an entry on */ entries?: string[] }
export interface Me {
  since: string;
  /** badge id → the day it was earned */
  badges: Record<string, string>;
  /** The level and league the celebration screen has already shown */
  level: number;
  league?: { week: string; tier: number };
  welcomed?: boolean;
  /** No pop-ups */
  quiet?: boolean;
  /** Shares weekly XP, level and streak with teams. Unset until they choose. */
  team?: boolean;
  /** The face shown on boards */
  face?: number;
  board?: BoardMe;
  /** Duels already counted, latest last */
  settled?: string[];
}
export interface TeamScore { uid: string; week: string; xp: number; last: number; day: string; today: number; level: number; streak: number; face: number; at: number }
export interface Cheer { id: string; from: string; to: string; day: string; seen: boolean }
export interface DuelScore { score: number; right: number; total: number }
export interface Duel { id: string; teamId: string; from: string; to: string; event: string; ids: string[]; at: number; scores: Record<string, DuelScore> }
export interface BoardRow { pid: string; name: string; school: string; xp: number; level: number; face: number }

const levelCol = (uid: string) => collection(db, 'users', uid, 'level');
const meRef = (uid: string) => doc(db, 'users', uid, 'level', 'me');
const yearRef = (uid: string, day: string) => doc(db, 'users', uid, 'level', `y${day.slice(0, 4)}`);
const ms = (t: unknown) => (t instanceof Timestamp ? t.toMillis() : Date.now());
const int = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.round(v)) : 0);

/** The changes as Firestore writes them: counts add up and lists grow, so two devices never overwrite each other */
function fields(delta: Delta) {
  const out: Record<string, unknown> = {};
  for (const k of SUMS) if (delta[k]) out[k] = increment(delta[k]!);
  for (const k of PEAKS) if (delta[k]) out[k] = delta[k];
  if (delta.events?.length) out.events = arrayUnion(...delta.events);
  if (delta.quests?.length) out.quests = arrayUnion(...delta.quests);
  return out;
}

export const levelService = {
  // ── Your own log ──
  /** Straight from the server. Offline, a cached read would look like a brand new account. */
  async load(uid: string): Promise<{ days: Days; me: Me | null }> {
    const found = await getDocsFromServer(levelCol(uid));
    const days: Days = {};
    let me: Me | null = null;
    for (const d of found.docs) {
      if (d.id === 'me') me = { badges: {}, level: 1, since: '', ...(d.data() as Partial<Me>) };
      else for (const [k, v] of Object.entries((d.data().days ?? {}) as Record<string, unknown>)) days[k] = readDay(v);
    }
    return { days, me };
  },
  async start(uid: string, days: Days, me: Me): Promise<void> {
    const years = new Map<string, Days>();
    for (const [k, d] of Object.entries(days)) years.set(k.slice(0, 4), { ...years.get(k.slice(0, 4)), [k]: d });
    const batch = writeBatch(db);
    for (const [y, list] of years) batch.set(yearRef(uid, y), { days: list });
    batch.set(meRef(uid), JSON.parse(JSON.stringify(me)));
    await batch.commit();
  },
  async add(uid: string, changes: Record<string, Delta>): Promise<void> {
    const batch = writeBatch(db);
    for (const [day, delta] of Object.entries(changes)) {
      const what = fields(delta);
      if (Object.keys(what).length) batch.set(yearRef(uid, day), { days: { [day]: what } }, { merge: true });
    }
    await batch.commit();
  },
  async saveMe(uid: string, patch: Partial<Me>): Promise<void> {
    await setDoc(meRef(uid), JSON.parse(JSON.stringify(patch)), { merge: true });
  },

  // ── Team board ──
  async shareScore(teamId: string, uid: string, s: Omit<TeamScore, 'uid' | 'at'>): Promise<void> {
    await setDoc(doc(db, 'teams', teamId, 'scores', uid), { ...s, at: serverTimestamp() });
  },
  async hideScore(teamId: string, uid: string): Promise<void> {
    await deleteDoc(doc(db, 'teams', teamId, 'scores', uid));
  },
  watchScores(teamId: string, cb: (list: TeamScore[]) => void, fail: () => void): () => void {
    return watchQuery(collection(db, 'teams', teamId, 'scores'), snap => cb(snap.docs.map(d => {
      const s = d.data();
      return { uid: d.id, week: String(s.week ?? ''), day: String(s.day ?? ''), xp: int(s.xp), last: int(s.last), today: int(s.today), level: int(s.level) || 1, streak: int(s.streak), face: int(s.face), at: ms(s.at) };
    })), err => { console.error('Could not load the team board:', err); fail(); });
  },

  // ── High fives ──
  async cheer(teamId: string, from: string, to: string, day: string): Promise<void> {
    await setDoc(doc(db, 'teams', teamId, 'cheers', `${from}_${to}_${day}`), { from, to, day, seen: false });
  },
  watchCheers(teamId: string, side: 'from' | 'to', uid: string, cb: (list: Cheer[]) => void): () => void {
    return watchQuery(query(collection(db, 'teams', teamId, 'cheers'), where(side, '==', uid)),
      snap => cb(snap.docs.map(d => ({ ...(d.data() as Omit<Cheer, 'id'>), id: d.id }))), err => console.error('Could not load high fives:', err));
  },
  async sawCheers(teamId: string, ids: string[]): Promise<void> {
    await Promise.all(ids.map(id => updateDoc(doc(db, 'teams', teamId, 'cheers', id), { seen: true })));
  },
  async clearCheers(teamId: string, ids: string[]): Promise<void> {
    await Promise.all(ids.map(id => deleteDoc(doc(db, 'teams', teamId, 'cheers', id))));
  },

  // ── Duels ──
  async challenge(teamId: string, d: { from: string; to: string; event: string; ids: string[]; score: DuelScore }): Promise<void> {
    await setDoc(doc(collection(db, 'teams', teamId, 'duels')), { from: d.from, to: d.to, event: d.event, ids: d.ids, at: serverTimestamp(), scores: { [d.from]: d.score } });
  },
  async getDuel(teamId: string, id: string): Promise<Duel | null> {
    const snap = await getDoc(doc(db, 'teams', teamId, 'duels', id));
    return snap.exists() ? readDuel(teamId, id, snap.data()) : null;
  },
  async answerDuel(teamId: string, id: string, uid: string, score: DuelScore): Promise<void> {
    await updateDoc(doc(db, 'teams', teamId, 'duels', id), { [`scores.${uid}`]: score });
  },
  async dropDuel(teamId: string, id: string): Promise<void> {
    await deleteDoc(doc(db, 'teams', teamId, 'duels', id));
  },
  watchDuels(teamId: string, uid: string, cb: (list: Duel[]) => void): () => void {
    const found: Record<'from' | 'to', Duel[]> = { from: [], to: [] };
    const stops = (['from', 'to'] as const).map(side => watchQuery(query(collection(db, 'teams', teamId, 'duels'), where(side, '==', uid)), snap => {
      found[side] = snap.docs.map(d => readDuel(teamId, d.id, d.data()));
      cb([...found.from, ...found.to].sort((a, b) => b.at - a.at));
    }, err => console.error('Could not load duels:', err)));
    return () => stops.forEach(s => s());
  },

  // ── Public leagues ──
  async claimBoardId(uid: string): Promise<string> {
    const ref = doc(collection(db, 'boardIds'));
    await setDoc(ref, { uid });
    return ref.id;
  },
  async post(board: string, pid: string, { school, ...row }: Omit<BoardRow, 'pid'>): Promise<void> {
    await setDoc(doc(db, 'boards', board, 'people', pid), { ...row, ...(school ? { school } : {}), at: serverTimestamp() });
  },
  async unpost(boards: string[], pid: string): Promise<void> {
    await Promise.all(boards.map(b => deleteDoc(doc(db, 'boards', b, 'people', pid))));
  },
  async releaseBoardId(pid: string): Promise<void> {
    await deleteDoc(doc(db, 'boardIds', pid));
  },
  async top(board: string, most = 50): Promise<BoardRow[]> {
    const snap = await getDocs(query(collection(db, 'boards', board, 'people'), orderBy('xp', 'desc'), limit(most)));
    return snap.docs.map(d => { const r = d.data(); return { pid: d.id, name: String(r.name ?? ''), school: String(r.school ?? ''), xp: int(r.xp), level: int(r.level) || 1, face: int(r.face) }; }).filter(r => r.name);
  },
  /** For the people who run the site: takes someone off this week's and last week's boards and stops that id from posting again */
  async removeFromLeagues(week: string, pid: string): Promise<void> {
    await deleteDoc(doc(db, 'boardIds', pid));
    await this.unpost([week, shift(week, -7)].flatMap(w => [0, 1, 2, 3, 4].map(tier => `${w}_${tier}`)), pid);
  },
  /** False once staff have taken this id off the leagues */
  async canPost(pid: string): Promise<boolean> {
    return (await getDoc(doc(db, 'boardIds', pid))).exists();
  },
  /** Where someone outside the top rows stands */
  async rankOf(board: string, xp: number): Promise<number> {
    return 1 + (await getCountFromServer(query(collection(db, 'boards', board, 'people'), where('xp', '>', xp)))).data().count;
  },
  async forgetBoard(uid: string): Promise<void> {
    await updateDoc(meRef(uid), { board: deleteField() });
  },
};

function readDuel(teamId: string, id: string, raw: Record<string, unknown>): Duel {
  const scores = Object.fromEntries(Object.entries((raw.scores ?? {}) as Record<string, DuelScore>).map(([k, s]) => [k, { score: int(s?.score), right: int(s?.right), total: int(s?.total) }]));
  return { id, teamId, from: String(raw.from), to: String(raw.to), event: String(raw.event), ids: Array.isArray(raw.ids) ? raw.ids.map(String) : [], at: ms(raw.at), scores };
}
