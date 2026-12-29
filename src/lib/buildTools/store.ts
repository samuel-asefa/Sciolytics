/**
 * Saved runs. Signed in, they live in users/{uid}/builds/{eventId}, with a copy in the browser so they
 * open at once and survive a gym with no signal. Signed out, they stay in the browser.
 */
import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { collection, deleteField, doc, FieldPath, getDocsFromServer, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { useAuth } from '../../contexts/AuthContext';
import { recordBuild } from '../level/store';
import type { Run, Value } from './types';

interface Log { runs: Record<string, Run>; goal: number | null }
/** What the account hasn't got yet: run id (or "goal") → when it changed */
type Unsent = Record<string, Record<string, number>>;
interface Box { logs: Record<string, Log>; unsent: Unsent }
interface Snapshot { box: Box; ready: boolean; failed: boolean }

/** Most runs one event keeps. Well under what one saved document can hold. */
export const MOST_RUNS = 500;
const GOAL = 'goal';
const GUEST = 'guest';
const EMPTY: Log = { runs: {}, goal: null };
const keyFor = (who: string) => `sciolytics:builds:${who}`;

let who: string | null = null;
let snap: Snapshot = { box: { logs: {}, unsent: {} }, ready: false, failed: false };
const listeners = new Set<() => void>();
const timers = new Map<string, ReturnType<typeof setTimeout>>();
let clock = 0;

const publish = (next: Partial<Snapshot>) => { snap = { ...snap, ...next }; listeners.forEach(l => l()); };

/** Only keeps what a run is meant to hold, whatever was stored */
function readRun(id: string, raw: unknown): Run | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<Run>;
  if (typeof r.at !== 'number' || (r.d !== 'B' && r.d !== 'C') || !r.v || typeof r.v !== 'object') return null;
  const v = Object.fromEntries(Object.entries(r.v).filter(([, x]) => x === null || typeof x === 'boolean' || typeof x === 'string' || (typeof x === 'number' && Number.isFinite(x)))) as Record<string, Value>;
  return { id, at: r.at, d: r.d, v, ...(typeof r.build === 'string' && r.build ? { build: r.build } : {}), ...(typeof r.note === 'string' && r.note ? { note: r.note } : {}) };
}
function readLog(raw: unknown): Log {
  const l = (raw ?? {}) as { runs?: Record<string, unknown>; goal?: unknown };
  const runs: Record<string, Run> = {};
  for (const [id, r] of Object.entries(l.runs ?? {})) { const run = readRun(id, r); if (run) runs[id] = run; }
  return { runs, goal: typeof l.goal === 'number' ? l.goal : null };
}
function readBox(name: string): Box {
  try {
    const raw = JSON.parse(localStorage.getItem(keyFor(name)) ?? '{}') as Partial<Box>;
    return { logs: Object.fromEntries(Object.entries(raw.logs ?? {}).map(([id, l]) => [id, readLog(l)])), unsent: raw.unsent ?? {} };
  } catch { return { logs: {}, unsent: {} }; }
}
function writeBox(name: string, box: Box) {
  try { localStorage.setItem(keyFor(name), JSON.stringify(box)); } catch { /* storage unavailable or full */ }
}

async function send(uid: string, event: string) {
  const sent = { ...snap.box.unsent[event] };
  const ids = Object.keys(sent);
  if (who !== uid || !ids.length) return;
  const log = snap.box.logs[event] ?? EMPTY;
  const runs = Object.fromEntries(ids.filter(id => id !== GOAL).map(id => {
    const run = log.runs[id];
    return [id, run ? JSON.parse(JSON.stringify(run)) : deleteField()];
  }));
  // Names each run it touches. A plain merge would keep a note that was cleared, and an empty `runs` would replace them all.
  const touched = [...Object.keys(runs).map(id => new FieldPath('runs', id)), ...(GOAL in sent ? [GOAL] : []), 'updatedAt'];
  try {
    await setDoc(doc(db, 'users', uid, 'builds', event), { runs, goal: log.goal, updatedAt: serverTimestamp() }, { mergeFields: touched });
  } catch (err) {
    console.error('Could not save to your account. The runs are still in this browser:', err);
    if (who === uid) publish({ failed: true });
    return;
  }
  if (who !== uid) return;
  // Anything changed again while this was on its way stays in the queue
  const left = Object.fromEntries(Object.entries(snap.box.unsent[event] ?? {}).filter(([id, at]) => sent[id] !== at));
  const box = { ...snap.box, unsent: { ...snap.box.unsent, [event]: left } };
  writeBox(uid, box);
  publish({ box, failed: false });
}

/** Changes one event's log, on screen and in the browser now and in the account a moment later */
function change(event: string, edit: (log: Log) => Log, touched: string[]) {
  const name = who ?? GUEST;
  const logs = { ...snap.box.logs, [event]: edit(snap.box.logs[event] ?? EMPTY) };
  const unsent = who ? { ...snap.box.unsent, [event]: { ...snap.box.unsent[event], ...Object.fromEntries(touched.map(id => [id, ++clock + Date.now()])) } } : {};
  const box = { logs, unsent };
  writeBox(name, box);
  publish({ box });
  const uid = who;
  if (!uid) return;
  clearTimeout(timers.get(event));
  timers.set(event, setTimeout(() => { void send(uid, event); }, 500));
}

let asked: string | undefined;
async function open(uid: string | null) {
  const name = uid ?? GUEST;
  if (asked === name) return;
  asked = name;
  who = uid;
  publish({ box: readBox(name), ready: !uid, failed: false });
  if (!uid) return;
  try {
    // Straight from the server. Offline, getDocs would answer "no runs" and hide the copy kept here.
    const found = await getDocsFromServer(collection(db, 'users', uid, 'builds'));
    if (who !== uid) return;
    const mine = snap.box;
    const logs: Record<string, Log> = {};
    for (const d of found.docs) logs[d.id] = readLog(d.data());
    // What this browser hasn't sent yet wins over the account's copy
    for (const [event, ids] of Object.entries(mine.unsent)) {
      const log = { runs: { ...(logs[event] ?? EMPTY).runs }, goal: (logs[event] ?? EMPTY).goal };
      for (const id of Object.keys(ids)) {
        if (id === GOAL) { log.goal = mine.logs[event]?.goal ?? null; continue; }
        const run = mine.logs[event]?.runs[id];
        if (run) log.runs[id] = run; else delete log.runs[id];
      }
      logs[event] = log;
    }
    const box = { logs, unsent: mine.unsent };
    writeBox(uid, box);
    publish({ box, ready: true });
    for (const event of Object.keys(mine.unsent)) void send(uid, event);
  } catch (err) {
    console.error('Could not open your saved runs. Showing the copy in this browser:', err);
    if (who === uid) { asked = undefined; publish({ ready: true, failed: true }); }
  }
}

// Back online: open the account again if that failed, else send what's waiting. And another tab may have saved something.
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    if (!who) return;
    if (asked === undefined) void open(who);
    else for (const event of Object.keys(snap.box.unsent)) void send(who, event);
  });
  window.addEventListener('storage', e => { if (e.key === keyFor(who ?? GUEST) && asked) publish({ box: readBox(who ?? GUEST) }); });
}

function useBox() {
  const { currentUser, loading } = useAuth();
  const uid = currentUser?.uid ?? null;
  useEffect(() => { if (!loading) void open(uid); }, [uid, loading]);
  return useSyncExternalStore(cb => { listeners.add(cb); return () => listeners.delete(cb); }, () => snap);
}

const sorted = (log?: Log) => Object.values(log?.runs ?? {}).sort((a, b) => a.at - b.at || a.id.localeCompare(b.id));

/** Every event's runs, for the overview */
export function useAllRuns(): { runs: Record<string, Run[]>; ready: boolean } {
  const { box, ready } = useBox();
  const runs = useMemo(() => Object.fromEntries(Object.entries(box.logs).map(([id, log]) => [id, sorted(log)])), [box]);
  return { runs, ready };
}

export function useBuildLog(event: string) {
  const { box, ready, failed } = useBox();
  const { currentUser } = useAuth();
  const log = box.logs[event];
  const runs = useMemo(() => sorted(log), [log]);
  // Runs saved here before signing in. Never moved on their own, because a computer can be shared.
  const waiting = useMemo(() => (currentUser && ready ? sorted(readBox(GUEST).logs[event]).length : 0), [currentUser, ready, event, box]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    runs, goal: log?.goal ?? null, ready, failed, waiting,
    save: (run: Run) => { if (who && !log?.runs[run.id]) recordBuild(); change(event, l => ({ ...l, runs: { ...l.runs, [run.id]: run } }), [run.id]); },
    remove: (id: string) => change(event, l => ({ ...l, runs: Object.fromEntries(Object.entries(l.runs).filter(([k]) => k !== id)) }), [id]),
    setGoal: (goal: number | null) => change(event, l => ({ ...l, goal }), [GOAL]),
    /** Moves the runs saved before signing in into the account */
    adopt: () => {
      const guest = readBox(GUEST);
      const theirs = guest.logs[event];
      if (!theirs) return;
      change(event, l => ({ runs: { ...theirs.runs, ...l.runs }, goal: l.goal ?? theirs.goal }), [...Object.keys(theirs.runs), GOAL]);
      delete guest.logs[event];
      writeBox(GUEST, guest);
      publish({});
    },
  };
}

export const newRunId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
