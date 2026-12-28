import { useEffect, useSyncExternalStore } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import { eventMeta, hasQuestions } from './events';

export type TaskKind = 'practice' | 'cards' | 'read' | 'notes' | 'test' | 'rush' | 'custom';

export interface PlanTask {
  id: string;
  /** YYYY-MM-DD, local time */
  date: string;
  kind: TaskKind;
  title: string;
  event?: string;
  minutes: number;
  done: boolean;
}

export interface StudyPlan {
  testName: string;
  /** YYYY-MM-DD or '' */
  testDate: string;
  minutesPerDay: number;
  /** weekdays that are study days, 0 = Sunday */
  weekdays: number[];
  events: string[];
  tasks: PlanTask[];
}

export interface EventAccuracy { event: string; answered: number; accuracy: number }

const EMPTY: StudyPlan = { testName: '', testDate: '', minutesPerDay: 45, weekdays: [0, 1, 2, 3, 4, 6], events: [], tasks: [] };

// ── Dates ────────────────────────────────────────────────────────────────────

export function toKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function fromKey(k: string): Date {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d);
}
export function addDays(d: Date, n: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}
export function daysUntil(key: string): number | null {
  if (!key) return null;
  const today = fromKey(toKey(new Date()));
  return Math.round((fromKey(key).getTime() - today.getTime()) / 86400000);
}

// ── Store (one plan, shared by the sidebar, dashboard and planner page) ──────

let plan: StudyPlan = EMPTY;
let loadedUid = '';
let ready = false;
let saveTimer: ReturnType<typeof setTimeout> | undefined;
let snapshot = { plan, ready };
const listeners = new Set<() => void>();

const cacheKey = (uid: string) => `sciolytics:plan:${uid}`;
const ref = (uid: string) => doc(db, 'users', uid, 'planner', 'data');

function emit() {
  snapshot = { plan, ready };
  listeners.forEach(l => l());
}

function clean(raw: Partial<StudyPlan> | null | undefined): StudyPlan {
  return {
    ...EMPTY,
    ...raw,
    tasks: Array.isArray(raw?.tasks) ? raw.tasks : [],
    events: Array.isArray(raw?.events) ? raw.events : [],
    weekdays: Array.isArray(raw?.weekdays) && raw.weekdays.length ? raw.weekdays : EMPTY.weekdays,
  };
}

async function load(uid: string) {
  if (loadedUid === uid) return;
  loadedUid = uid;
  ready = false;
  try { plan = clean(JSON.parse(localStorage.getItem(cacheKey(uid)) || 'null')); } catch { plan = EMPTY; }
  emit();
  try {
    const snap = await getDoc(ref(uid));
    if (loadedUid !== uid) return;
    if (snap.exists()) plan = clean(snap.data() as Partial<StudyPlan>);
  } catch (err) {
    console.error('Could not load the study plan:', err);
  }
  ready = true;
  emit();
}

export function updatePlan(patch: Partial<StudyPlan>) {
  plan = { ...plan, ...patch };
  emit();
  const uid = loadedUid;
  if (!uid) return;
  try { localStorage.setItem(cacheKey(uid), JSON.stringify(plan)); } catch { /* storage unavailable */ }
  clearTimeout(saveTimer);
  const value = plan;
  // JSON round-trip drops undefined fields, which Firestore rejects
  saveTimer = setTimeout(() => { setDoc(ref(uid), JSON.parse(JSON.stringify(value))).catch(err => console.error('Could not save the study plan:', err)); }, 600);
}

export function toggleTask(id: string) {
  updatePlan({ tasks: plan.tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t)) });
}

export function usePlanner() {
  const { currentUser } = useAuth();
  const uid = currentUser?.uid;
  useEffect(() => { if (uid) load(uid); }, [uid]);
  const s = useSyncExternalStore(cb => { listeners.add(cb); return () => listeners.delete(cb); }, () => snapshot);
  return { ...s, daysLeft: daysUntil(s.plan.testDate) };
}

// ── Building a plan ──────────────────────────────────────────────────────────

let seq = 0;
const uid = () => `${Date.now().toString(36)}${(seq++).toString(36)}`;

export const TASK_LABEL: Record<TaskKind, string> = {
  practice: 'Practice', cards: 'Flashcards', read: 'Read', notes: 'Cheat sheet', test: 'Timed test', rush: 'Question Rush', custom: 'Task',
};

function makeTask(kind: TaskKind, date: string, event: string, minutes: number): PlanTask {
  const title = {
    practice: `Practice ${event}`,
    cards: `Review ${event} flashcards`,
    read: `Read the ${event} guide`,
    notes: `Work on the ${event} cheat sheet`,
    test: `Timed ${event} test`,
    rush: `${event} Question Rush`,
    custom: event,
  }[kind];
  return { id: uid(), date, kind, event, minutes, done: false, title };
}

/**
 * Fills study days between today and the tournament (four weeks at most).
 * Weaker events come round more often; each event moves read → practice →
 * flashcards → rush → timed test, and the last two days are light review.
 */
export function buildTasks(p: Pick<StudyPlan, 'testDate' | 'minutesPerDay' | 'weekdays' | 'events'>, stats: EventAccuracy[]): PlanTask[] {
  if (!p.events.length) return [];
  const today = fromKey(toKey(new Date()));
  const left = daysUntil(p.testDate);
  const span = Math.min(28, left === null ? 14 : Math.max(0, left));

  const weight = (ev: string) => {
    const s = stats.find(x => x.event === ev);
    if (!s || s.answered < 5) return 1.6;
    return 0.7 + (100 - s.accuracy) / 50;
  };
  const debt = new Map(p.events.map(e => [e, weight(e)]));
  const stage = new Map(p.events.map(e => [e, 0]));
  const nextEvent = (skip?: string) => {
    const pool = p.events.filter(e => e !== skip || p.events.length === 1);
    const ev = pool.reduce((a, b) => (debt.get(b)! > debt.get(a)! ? b : a));
    p.events.forEach(e => debt.set(e, debt.get(e)! + weight(e)));
    debt.set(ev, 0);
    return ev;
  };

  const tasks: PlanTask[] = [];
  for (let i = 0; i < span || (i === 0 && span === 0); i++) {
    const day = addDays(today, i);
    const toGo = left === null ? 99 : left - i;
    if (!p.weekdays.includes(day.getDay()) && toGo > 2) continue;
    const key = toKey(day);
    let budget = p.minutesPerDay;
    if (toGo <= 2) {
      const ev = nextEvent();
      tasks.push(makeTask('cards', key, ev, 15), makeTask('notes', key, nextEvent(ev), 20));
      continue;
    }
    let last: string | undefined;
    while (budget >= 10 && tasks.filter(t => t.date === key).length < 4) {
      const ev = nextEvent(last);
      last = ev;
      const meta = eventMeta(ev);
      // Events with no question set yet get reading and key-term cards instead of tests
      const cycle: [TaskKind, number][] = !hasQuestions(meta.name)
        ? [['read', 20], ['cards', 10], ['notes', 25], ['cards', 10]]
        : [['read', 15], ['practice', 20], ['cards', 10], ['practice', 20], ['rush', 10], ['test', 30]];
      const s = stage.get(ev)!;
      const [kind, min] = cycle[s % cycle.length];
      stage.set(ev, s + 1);
      const minutes = Math.min(min, Math.max(10, budget));
      tasks.push(makeTask(kind, key, ev, minutes));
      budget -= minutes;
    }
  }
  return tasks;
}

/** Where a task takes you. */
export function taskLink(t: PlanTask): { to: string; state?: Record<string, unknown> } {
  const m = t.event ? eventMeta(t.event) : null;
  switch (t.kind) {
    case 'cards': return { to: m ? `/flashcards/${m.slug}` : '/flashcards' };
    case 'read': return { to: m?.wikiId ? `/wiki/${m.wikiId}` : '/wiki' };
    case 'notes': return { to: '/cheatsheets' };
    case 'rush': return { to: '/rush', state: { event: t.event } };
    case 'custom': return { to: '/planner' };
    default: return { to: '/practice', state: { selectedEvent: t.event } };
  }
}

// ── Calendar export ──────────────────────────────────────────────────────────

const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

/** iCalendar file that Google, Apple and Outlook calendars can all import. */
export function toICS(p: StudyPlan): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const day = (k: string, n = 0) => toKey(addDays(fromKey(k), n)).replace(/-/g, '');
  const event = (id: string, date: string, summary: string, description: string) => [
    'BEGIN:VEVENT', `UID:${id}@sciolytics`, `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${day(date)}`, `DTEND;VALUE=DATE:${day(date, 1)}`,
    `SUMMARY:${esc(summary)}`, `DESCRIPTION:${esc(description)}`, 'END:VEVENT',
  ];
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Sciolytics//Study planner//EN', 'CALSCALE:GREGORIAN',
    ...p.tasks.flatMap(t => event(t.id, t.date, t.title, `${t.minutes} minutes`)),
    ...(p.testDate ? event('tournament', p.testDate, p.testName || 'Science Olympiad tournament', 'Good luck!') : []),
    'END:VCALENDAR',
  ].join('\r\n');
}
