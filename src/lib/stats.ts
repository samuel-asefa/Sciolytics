import { useEffect, useState, useSyncExternalStore } from 'react';
import { firestoreService } from '../services/firestoreService';
import { useAuth } from '../contexts/AuthContext';
import { useUserData } from '../contexts/UserDataContext';

export interface AnswerLite { event: string; subtopic: string; difficulty: string; isCorrect: boolean; at: number }
export interface Skill { event: string; subtopic: string; answered: number; correct: number; accuracy: number }

let cache: { key: string; data: Promise<AnswerLite[]> } | null = null;

/** Every answer the user has given, newest first. Re-read only after new answers. */
export function useAnswers(): { answers: AnswerLite[]; ready: boolean } {
  const { currentUser } = useAuth();
  const { summary, loaded } = useUserData();
  const uid = currentUser?.uid;
  const count = summary?.questionsAnswered ?? 0;
  const [state, setState] = useState<{ answers: AnswerLite[]; ready: boolean }>({ answers: [], ready: false });

  useEffect(() => {
    if (!uid || !loaded) return;
    if (!count) { setState({ answers: [], ready: true }); return; }
    const key = `${uid}:${count}`;
    if (cache?.key !== key) cache = { key, data: firestoreService.getAnswers(uid) };
    let cancelled = false;
    cache.data
      .then(answers => { if (!cancelled) setState({ answers, ready: true }); })
      .catch(err => { console.error('Could not load answers:', err); cache = null; if (!cancelled) setState({ answers: [], ready: true }); });
    return () => { cancelled = true; };
  }, [uid, count, loaded]);

  return state;
}

/** Accuracy per subtopic from each one's latest 40 answers, weakest first. */
export function rankSkills(answers: AnswerLite[], min = 3): Skill[] {
  const map = new Map<string, Skill>();
  for (const a of answers) {
    const key = `${a.event}|${a.subtopic}`;
    const s = map.get(key) ?? { event: a.event, subtopic: a.subtopic || 'General', answered: 0, correct: 0, accuracy: 0 };
    if (s.answered < 40) { s.answered += 1; if (a.isCorrect) s.correct += 1; }
    map.set(key, s);
  }
  return [...map.values()]
    .filter(s => s.answered >= min)
    .map(s => ({ ...s, accuracy: Math.round((s.correct / s.answered) * 100) }))
    .sort((a, b) => a.accuracy - b.accuracy || b.answered - a.answered);
}

export interface Estimate { low: number; mid: number; high: number; sample: number }

/**
 * Likely score out of `n` on a similar mix of questions, from the last 100
 * answers. 80% interval of a binomial draw, widened for how little we've seen.
 */
export function estimateScore(answers: AnswerLite[], n = 50): Estimate | null {
  const recent = answers.slice(0, 100);
  if (recent.length < 20) return null;
  const p = recent.filter(a => a.isCorrect).length / recent.length;
  const sd = Math.sqrt(Math.max(0.01, p * (1 - p)) * (n + (n * n) / recent.length));
  const clamp = (v: number) => Math.max(0, Math.min(n, Math.round(v)));
  return { low: clamp(p * n - 1.28 * sd), mid: clamp(p * n), high: clamp(p * n + 1.28 * sd), sample: recent.length };
}

/** Consecutive active days; an empty today doesn't break it. */
export function streakOf(days: { count: number }[]): number {
  let i = days.length - 1;
  if (i >= 0 && days[i].count === 0) i--;
  let s = 0;
  for (; i >= 0 && days[i].count > 0; i--) s++;
  return s;
}

const GOAL_KEY = 'sciolytics:dailyGoal';
const goalListeners = new Set<() => void>();
function readGoal() {
  try { return Math.max(5, parseInt(localStorage.getItem(GOAL_KEY) || '20', 10) || 20); } catch { return 20; }
}
export function writeGoal(g: number) {
  const v = Math.max(5, Math.min(500, g || 20));
  try { localStorage.setItem(GOAL_KEY, String(v)); } catch { /* storage unavailable */ }
  goalListeners.forEach(l => l());
}
/** Questions per day, shared by the home page and the flask in the menu bar. */
export function useGoal() {
  return useSyncExternalStore(cb => { goalListeners.add(cb); return () => goalListeners.delete(cb); }, readGoal);
}
