import { useEffect, useState } from 'react';
import type { Question } from '../../data/questionBank';

export interface BankStats {
  questions: number;
  subtopics: number;
  /** events with enough questions to practice on, not just a sample */
  byEvent: Record<string, number>;
  demo: Question[];
  wall: Question[];
}

const DEMO_EVENTS = ['Dynamic Planet', 'Anatomy & Physiology', 'Astronomy', 'Chemistry Lab', 'Rocks and Minerals', 'Disease Detectives', 'Circuit Lab', 'Botany'];
const WALL_EVENTS = ['Forensics', 'Water Quality', 'Designer Genes', 'Thermodynamics', 'Remote Sensing', 'Codebusters', 'Hovercraft', 'Protein Modeling', 'Botany', 'Astronomy', 'Circuit Lab', 'Rocks and Minerals'];

// The wall shows a question without its choices, so it has to stand on its own
const NEEDS_CHOICES = /\b(these|following|above|below|shown|pictured|figure|diagram|image|except|not)\b/i;

const usable = (q: Question, max: number) =>
  q.type === 'MCQ' && !!q.options && q.options.length >= 3 && q.options.length <= 5 &&
  q.options.includes(q.correctAnswer) && q.options.every(o => o.length < 64) &&
  q.question.length < max && q.question.length > 30;

function pick(bank: Question[], events: string[], n: number, max: number, skip: Set<string>, demo: boolean) {
  const out: Question[] = [];
  for (const ev of events) {
    const pool = bank.filter(q => q.event === ev && !skip.has(q.id) && usable(q, max) && (demo ? (q.explanation?.length ?? 0) > 30 : !NEEDS_CHOICES.test(q.question)));
    if (pool.length) {
      const q = pool[Math.floor(Math.random() * pool.length)];
      skip.add(q.id);
      out.push(q);
    }
    if (out.length === n) break;
  }
  return out;
}

/** Loads the question bank in the background so the page paints first. */
export function useBank(): BankStats | null {
  const [stats, setStats] = useState<BankStats | null>(null);
  useEffect(() => {
    let cancelled = false;
    const load = () => import('../../data/questionBank').then(({ questionBank }) => {
      if (cancelled) return;
      const byEvent: Record<string, number> = {};
      const subs = new Set<string>();
      questionBank.forEach(q => {
        byEvent[q.event] = (byEvent[q.event] ?? 0) + 1;
        subs.add(`${q.event}:${q.subtopic}`);
      });
      const seen = new Set<string>();
      setStats({
        questions: questionBank.length,
        subtopics: subs.size,
        byEvent,
        demo: pick(questionBank, DEMO_EVENTS, 6, 170, seen, true),
        wall: pick(questionBank, WALL_EVENTS, 9, 230, seen, false),
      });
    });
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(load); else setTimeout(load, 200);
    return () => { cancelled = true; };
  }, []);
  return stats;
}

export function sourceOf(q: Question) {
  return [q.tournament, q.year].filter(Boolean).join(' ') || 'Sciolytics question bank';
}
