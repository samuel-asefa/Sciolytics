/**
 * Your level, live. Pages report what happened (an answer, a card, a finished Rush), and this works out the XP,
 * shows it at once and saves it a moment later.
 */
import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import type { Question } from '../../data/questionBank';
import { firestoreService, type Team } from '../../services/firestoreService';
import { levelService, type Me } from '../../services/levelService';
import { shift, toKey, todayKey, weekOf } from '../days';
import { loadAnswers, noteAnswer } from '../stats';
import { badgesOf, type Badge } from './badges';
import {
  addTo, beforeOf, DAY_CAP, earn, isGuessing, join, learn, levelOf, readDay, replay, streakOf, totals, weekXp, worth, xpOf,
  type Act, type Days, type Delta, type Known, type Try,
} from './engine';
import { leagueOf } from './league';
import { shownName, tidy, type Shown } from './names';
import { ALL_XP, questsOf, weekQuestOf } from './quests';

export type Moment =
  | { kind: 'welcome'; level: number; xp: number; badges: number; days: number }
  | { kind: 'level'; from: number; to: number }
  | { kind: 'badges'; badges: Badge[] }
  | { kind: 'league'; from: number; to: number };
/** One line of "what you earned" after a test, a Rush or a deck */
export interface Line { label: string; n: number; xp: number }
export interface Pop { key: number; xp: number; quest?: string }

interface State { uid: string | null; ready: boolean; failed: boolean; days: Days; me: Me; moments: Moment[]; pops: Pop[]; tally: Line[] }

const NOBODY: Me = { since: '', badges: {}, level: 1 };
let state: State = { uid: null, ready: false, failed: false, days: {}, me: NOBODY, moments: [], pops: [], tally: [] };
const listeners = new Set<() => void>();
function set(patch: Partial<State>) {
  state = { ...state, ...patch };
  listeners.forEach(l => l());
}

const keyFor = (uid: string) => `sciolytics:level:${uid}`;
function mirror() {
  if (!state.uid) return;
  try { localStorage.setItem(keyFor(state.uid), JSON.stringify({ days: state.days, me: state.me })); } catch { /* storage full or off */ }
}
function readMirror(uid: string): { days: Days; me: Me } | null {
  try {
    const raw = JSON.parse(localStorage.getItem(keyFor(uid)) || 'null');
    return raw?.me ? { days: Object.fromEntries(Object.entries(raw.days ?? {}).map(([k, d]) => [k, readDay(d)])), me: { ...NOBODY, ...raw.me } } : null;
  } catch { return null; }
}

// ── What it all adds up to ──
export function summarize(uid: string, days: Days, today = todayKey()) {
  const xp = xpOf(days), streak = streakOf(days, today), league = leagueOf(days, today), all = totals(days);
  const day = days[today] ?? readDay(null);
  const quests = questsOf(uid, today, days).map(q => {
    const done = day.quests.includes(q.id);
    return { ...q, done, have: done ? q.need : Math.min(q.need, q.of(day)) };
  });
  const sweeps = Object.values(days).filter(d => d.quests.includes('all')).length;
  return {
    today, day, all, xp, level: levelOf(xp), streak, league, quests, week: weekQuestOf(uid, today, days), sweeps,
    badges: badgesOf({ all, days, streak, tier: league.league.tier, sweeps }),
  };
}
export type Summary = ReturnType<typeof summarize>;

// ── Opening ──
let known: Map<string, Known> | null = null;
/** Things that happened before the account finished loading */
let waiting: (() => void)[] = [];
let waitingSince = 0;

async function open(uid: string | null) {
  if (state.uid === uid) return;
  if (state.uid) void flush();
  known = null; waiting = []; waitingSince = 0; recent = []; row = 0; pending = {}; teams = null; posted = '';
  const saved = uid ? readMirror(uid) : null;
  set({ uid, ready: false, failed: false, days: saved?.days ?? {}, me: saved?.me ?? NOBODY, moments: [], pops: [], tally: [] });
  if (!uid) return;
  try {
    const found = await levelService.load(uid);
    if (state.uid !== uid) return;
    if (found.me) set({ days: found.days, me: found.me });
    else await begin(uid);
  } catch (err) {
    console.error('Could not load your level. Showing the copy in this browser:', err);
    if (state.uid === uid) set({ failed: true });
  }
  if (state.uid !== uid) return;
  await recall(uid);
  if (state.uid !== uid) return;
  set({ ready: true });
  mirror();
  const jobs = waiting;
  waiting = [];
  jobs.forEach(run => run());
  celebrate();
  void retireMadeUp().then(() => publish());
}

/** First visit since levels arrived: what they already studied counts */
async function begin(uid: string) {
  const past = (await loadAnswers(uid)).map(a => ({ id: a.id, event: a.event, difficulty: a.difficulty, right: a.isCorrect, at: a.at, day: toKey(new Date(a.at)) })).reverse();
  if (state.uid !== uid) return;
  const { days } = replay(past);
  const today = todayKey(), s = summarize(uid, days, today);
  const got = s.badges.filter(b => b.got);
  const me: Me = { since: today, badges: Object.fromEntries(got.map(b => [b.id, today])), level: s.level.level, league: { week: s.league.week, tier: s.league.league.tier }, welcomed: true };
  await levelService.start(uid, days, me);
  if (state.uid !== uid) return;
  set({ days, me, moments: s.xp ? [{ kind: 'welcome', level: s.level.level, xp: s.xp, badges: got.length, days: Object.keys(days).length }] : [] });
}

/** Which questions they've had, so the same one doesn't pay twice */
async function recall(uid: string) {
  try {
    const answers = await loadAnswers(uid);
    if (state.uid !== uid) return;
    const before = waitingSince || Infinity;
    known = replay(answers.filter(a => a.at < before).map(a => ({ id: a.id, event: a.event, difficulty: a.difficulty, right: a.isCorrect, at: a.at, day: toKey(new Date(a.at)) })).reverse()).known;
  } catch { known = new Map(); }
}

// ── Earning ──
let recent: Try[] = [];
let row = 0;
let pops = 0;
let pending: Record<string, Delta> = {};
let timer: ReturnType<typeof setTimeout> | undefined;

function note(tally: Line[], label: string, xp: number): Line[] {
  const i = tally.findIndex(l => l.label === label);
  return i < 0 ? [...tally, { label, n: 1, xp }] : tally.map((l, j) => (j === i ? { ...l, n: l.n + 1, xp: l.xp + xp } : l));
}

/** Adds one thing you did, then any quests it finished. Returns the XP. */
function award(act: Act, label: string, silent = false): number {
  const { uid } = state;
  if (!uid) return 0;
  const today = todayKey();
  let days = state.days, tally = state.tally, sum = 0;
  const take = (a: Act, name: string) => {
    const delta = earn(days[today], a);
    if (!Object.keys(delta).length) return 0;
    days = { ...days, [today]: addTo(days[today], delta) };
    pending = { ...pending, [today]: join(pending[today] ?? {}, delta) };
    if (delta.xp) tally = note(tally, name, delta.xp);
    sum += delta.xp ?? 0;
    return delta.xp ?? 0;
  };
  const own = take(act, label);
  const popped: Pop[] = own && !silent ? [{ key: ++pops, xp: own }] : [];
  const now = summarize(uid, days, today);
  for (const q of now.quests) {
    if (q.done || q.have < q.need) continue;
    const xp = take({ kind: 'quest', id: q.id, xp: q.xp }, 'Quests');
    popped.push({ key: ++pops, xp, quest: q.text });
  }
  if (now.quests.every(q => q.done || q.have >= q.need) && !days[today]?.quests.includes('all')) popped.push({ key: ++pops, xp: take({ kind: 'quest', id: 'all', xp: ALL_XP }, 'Quests'), quest: 'All three quests' });
  const week = weekQuestOf(uid, today, days);
  if (!week.done && week.have >= week.need) popped.push({ key: ++pops, xp: take({ kind: 'quest', id: 'week', xp: week.xp }, 'Quests'), quest: week.text });
  set({ days, tally, pops: state.me.quiet ? [] : [...state.pops, ...popped].slice(-4) });
  mirror();
  celebrate();
  clearTimeout(timer);
  timer = setTimeout(() => { void flush(); }, 1500);
  return sum;
}

function when(run: () => number): number {
  if (state.ready) return run();
  if (state.uid) { waitingSince ||= Date.now(); waiting.push(run); }
  return 0;
}

/** Saves an answer and counts it. Returns the XP it earned. */
export function recordAnswer(uid: string, q: Question, right: boolean, how: { seconds?: number; own?: boolean; rush?: boolean } = {}): { xp: number; saved: Promise<void> } {
  const at = Date.now();
  const saved = firestoreService.saveAnswer(uid, q, right);
  noteAnswer(uid, { id: q.id, event: q.event, subtopic: q.subtopic, difficulty: q.difficulty, isCorrect: right, at });
  let worthIt = 0;
  const xp = when(() => {
    const day = todayKey();
    known ??= new Map();
    row = right ? row + 1 : 0;
    const act: Extract<Act, { kind: 'answer' }> = {
      kind: 'answer', right, difficulty: q.difficulty, event: q.event, before: beforeOf(known.get(q.id), day), row,
      own: how.own, rush: how.rush, quick: !how.rush && how.seconds !== undefined && how.seconds < 2, guessing: !how.rush && isGuessing(recent),
    };
    if (!how.own) learn(known, q.id, right, day);
    if (!how.rush) recent = [...recent, { right, seconds: how.seconds }].slice(-30);
    worthIt = worth(act);
    return award(act, how.own ? 'Community and own tests' : !right ? 'New questions tried' : act.before === 'missed' ? 'Missed before, right now' : act.before === 'new' ? 'Right the first time' : 'Right again');
  });
  return { xp: how.rush ? worthIt : xp, saved };
}
export const recordCard = () => when(() => award({ kind: 'card' }, 'Flashcards'));
export const recordRush = (stars: number, score: number, earned: number) => when(() => award({ kind: 'rush', stars, score, earned }, 'Rush', true));
export const recordBuild = () => when(() => award({ kind: 'build' }, 'Build runs'));
export const recordTask = () => when(() => award({ kind: 'task' }, 'Plan'));
export const recordPerfect = () => when(() => award({ kind: 'perfect' }, 'Nothing wrong', true));
export const recordCheer = () => when(() => award({ kind: 'cheer' }, 'High fives'));
/** Counts a finished duel once, whichever device sees the result first */
export const recordDuel = (id: string, won: boolean) => when(() => {
  const settled = state.me.settled ?? [];
  if (settled.includes(id)) return 0;
  save({ settled: [...settled, id].slice(-60) });
  return award({ kind: 'duel', won }, won ? 'Won a duel' : 'Played a duel', true);
});
/** Once a week, when the team reaches its goal */
export function recordTeamGoal() {
  when(() => {
    const week = weekOf(todayKey());
    if (Array.from({ length: 7 }, (_, i) => state.days[shift(week, i)]).some(d => d?.quests.includes('team'))) return 0;
    return award({ kind: 'quest', id: 'team', xp: TEAM_XP }, 'Team goal');
  });
}
export const TEAM_XP = 75;

export const startTally = () => set({ tally: [] });
export const dropPop = (key: number) => set({ pops: state.pops.filter(p => p.key !== key) });

// ── Celebrating ──
/** Lines up what's new since the last celebration. The screen waits until nobody is in the middle of a test. */
function celebrate() {
  const { uid, me, days } = state;
  if (!uid || !state.ready || !me.since) return;
  const s = summarize(uid, days);
  const fresh: Moment[] = [];
  const patch: Partial<Me> = {};
  if (s.level.level > me.level) { fresh.push({ kind: 'level', from: me.level, to: s.level.level }); patch.level = s.level.level; }
  const tier = s.league.league.tier;
  if (me.league && me.league.week !== s.league.week) {
    if (tier > me.league.tier) fresh.push({ kind: 'league', from: me.league.tier, to: tier });
    patch.league = { week: s.league.week, tier };
  } else if (!me.league) patch.league = { week: s.league.week, tier };
  const badges = s.badges.filter(b => b.got && !me.badges[b.id]);
  if (badges.length) { fresh.push({ kind: 'badges', badges }); patch.badges = Object.fromEntries(badges.map(b => [b.id, s.today])); }
  if (!Object.keys(patch).length) return;
  save(patch);
  if (fresh.length && !me.quiet) set({ moments: merge(state.moments, fresh) });
}
/** Two level-ups in one test are one celebration */
function merge(old: Moment[], fresh: Moment[]): Moment[] {
  const out = [...old];
  for (const m of fresh) {
    const i = out.findIndex(o => o.kind === m.kind);
    const o = out[i];
    if (o?.kind === 'level' && m.kind === 'level') out[i] = { ...m, from: o.from };
    else if (o?.kind === 'badges' && m.kind === 'badges') out[i] = { kind: 'badges', badges: [...o.badges, ...m.badges] };
    else out.push(m);
  }
  return out;
}
export const nextMoment = () => set({ moments: state.moments.slice(1) });

function save(patch: Partial<Me>) {
  const { uid } = state;
  if (!uid) return;
  set({ me: { ...state.me, ...patch, badges: { ...state.me.badges, ...patch.badges } } });
  mirror();
  levelService.saveMe(uid, patch).catch(err => console.error('Could not save your level settings:', err));
}

// ── Saving ──
async function flush(): Promise<void> {
  clearTimeout(timer);
  const { uid } = state;
  if (!uid || !Object.keys(pending).length) return;
  const sent = pending;
  pending = {};
  try {
    await levelService.add(uid, sent);
    if (state.uid === uid) { set({ failed: false }); void publish(); }
  } catch (err) {
    console.error('Could not save your XP. Trying again with the next change:', err);
    if (state.uid !== uid) return;
    const later = pending;
    pending = { ...sent };
    for (const [k, d] of Object.entries(later)) pending[k] = join(pending[k] ?? {}, d);
    set({ failed: true });
  }
}

// ── Sharing ──
let teams: Promise<Team[]> | null = null;
let posted = '';
let postedAt = 0;
let postTimer: ReturnType<typeof setTimeout> | undefined;
const GAP = 40000;
export const boardOf = (week: string, tier: number) => `${week}_${tier}`;
export function myTeams(uid: string) {
  teams ??= firestoreService.getUserTeams(uid).catch(err => { teams = null; throw err; });
  return teams;
}

/** Sends the week's XP to the boards this account joined, at most every 40 seconds */
async function publish(now = false): Promise<void> {
  const { uid, me, ready } = state;
  if (!uid || !ready || (!me.team && !inLeague(me))) return;
  const wait = postedAt + GAP - Date.now();
  clearTimeout(postTimer);
  if (!now && wait > 0) { postTimer = setTimeout(() => { void publish(); }, wait); return; }
  const s = summarize(uid, state.days);
  const { week, league, xp } = s.league, face = me.face ?? 0;
  const mine = { week, xp: Math.min(xp, DAY_CAP * 7), last: Math.min(weekXp(state.days, shift(week, -7)), DAY_CAP * 7), day: s.today, today: s.day.xp, level: s.level.level, streak: s.streak.now, face };
  const what = JSON.stringify([mine, me.team, me.board]);
  if (what === posted) return;
  posted = what; postedAt = Date.now();
  const jobs: Promise<unknown>[] = [];
  if (me.team) jobs.push(myTeams(uid).then(list => Promise.all(list.map(t => levelService.shareScore(t.id, uid, mine)))));
  if (me.board && inLeague(me)) {
    const b = me.board, here = boardOf(week, league.tier), last = shift(week, -7);
    if (mine.xp) jobs.push(levelService.post(here, b.pid, { xp: mine.xp, level: mine.level, face, name: shownName({ name: b.name!, short: !!b.short }), school: b.school ?? '' }));
    // Last week's entry stays up so the result can be seen. Older ones go.
    const old = (b.entries ?? []).filter(e => e.slice(0, 10) < last);
    const entries = [...new Set([...(b.entries ?? []).filter(e => !old.includes(e)), ...(mine.xp ? [here] : [])])];
    if (old.length) jobs.push(levelService.unpost(old, b.pid));
    if (entries.join() !== (b.entries ?? []).join()) save({ board: { ...b, entries } });
  }
  const results = await Promise.allSettled(jobs);
  for (const r of results) if (r.status === 'rejected') { console.warn('Could not update a leaderboard:', r.reason); posted = ''; }
  // Taken off the leagues by staff: stop posting
  const b = me.board;
  if (b && inLeague(me) && results.some(r => r.status === 'rejected') && !(await levelService.canPost(b.pid).catch(() => true)) && state.uid === uid) save({ board: { ...b, on: false, entries: [] } });
}

/** Says yes or no to sharing weekly XP, level and streak with teams */
export async function setTeamSharing(on: boolean): Promise<void> {
  const { uid } = state;
  if (!uid) return;
  teams = null;
  save({ team: on });
  if (on) { posted = ''; await publish(true); } else await Promise.all((await myTeams(uid)).map(t => levelService.hideScore(t.id, uid)));
}
/** On the public league boards under their own name */
export const inLeague = (me: Me) => !!me.board?.on && !!me.board.name;

/** Joins the leagues, or changes how someone already in them appears */
/** False if staff have taken this person off the leagues */
export async function joinLeague(as: Shown): Promise<boolean> {
  const { uid, me } = state;
  if (!uid) return true;
  if (me.board && !(await levelService.canPost(me.board.pid))) { save({ board: { ...me.board, on: false, entries: [] } }); return false; }
  const shown = { name: tidy(as.name), school: tidy(as.school), short: as.short };
  const old = me.board, { week, league } = summarize(uid, state.days).league, here = boardOf(week, league.tier);
  // Last week's entry still has the old name on it
  const stale = (old?.entries ?? []).filter(e => e !== here);
  if (old && stale.length) await levelService.unpost(stale, old.pid);
  const pid = old?.pid ?? await levelService.claimBoardId(uid);
  if (state.uid !== uid) return true;
  save({ board: { pid, on: true, entries: (old?.entries ?? []).filter(e => e === here), ...shown } });
  posted = '';
  await publish(true);
  return true;
}
export async function leaveLeague(): Promise<void> {
  const { uid } = state, b = state.me.board;
  if (!b) return;
  await levelService.unpost(b.entries ?? [], b.pid);
  if (state.uid === uid) save({ board: { ...b, on: false, entries: [] } });
}
/** The leagues used made-up names at first. Those entries come off, and nobody's real name goes up until they say so. */
async function retireMadeUp(): Promise<void> {
  if (!state.me.board?.on || state.me.board.name) return;
  try { await leaveLeague(); } catch (err) { console.warn('Could not take down an old league entry:', err); }
}
export function pickFace(face: number): void {
  save({ face });
  clearTimeout(postTimer);
  postTimer = setTimeout(() => { void publish(true); }, 12000);
}
export const setQuiet = (quiet: boolean) => { save({ quiet }); if (quiet) set({ moments: [], pops: [] }); };

if (typeof window !== 'undefined') {
  // Closing the tab or switching apps: send what's left
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') void flush(); });
  window.addEventListener('pagehide', () => { void flush(); });
  window.addEventListener('online', () => { void flush(); });
}

const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; };
/** Everything about the signed-in person's level */
export function useLevel() {
  const { currentUser, loading } = useAuth();
  const uid = currentUser?.uid ?? null;
  useEffect(() => { if (!loading) void open(uid); }, [uid, loading]);
  const s = useSyncExternalStore(subscribe, () => state);
  const today = todayKey();
  const sum = useMemo(() => summarize(s.uid ?? '', s.days, today), [s.uid, s.days, today]);
  return { ...s, ...sum };
}
export type LevelView = ReturnType<typeof useLevel>;
