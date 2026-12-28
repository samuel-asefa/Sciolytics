import { useEffect, useState } from 'react';
import type { Question } from '../../data/questionBank';
import { GUIDE_COUNTS } from '../../data/guides/counts';
import { shuffle } from '../../lib/shuffle';

/** Questions in the bank, without loading any of it */
export const BANK_SIZE = Object.values(GUIDE_COUNTS).reduce((n, c) => n + c.questions, 0);

export interface Samples { demo: Question[]; wall: Question[] }

/** One random question from each of the first n events */
function onePerEvent(list: Question[], n: number): Question[] {
  const seen = new Set<string>();
  return shuffle(list).filter(q => !seen.has(q.event) && seen.add(q.event)).slice(0, n);
}

/** Loads a few past tournament questions in the background so the page paints first. */
export function useSamples(): Samples | null {
  const [samples, setSamples] = useState<Samples | null>(null);
  useEffect(() => {
    let cancelled = false;
    const load = () => import('../../data/bank/landing.json').then(({ default: all }) => {
      if (cancelled) return;
      setSamples({ demo: onePerEvent(all.demo as Question[], 6), wall: onePerEvent(all.wall as Question[], 9) });
    }).catch(console.error);
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(load); else setTimeout(load, 200);
    return () => { cancelled = true; };
  }, []);
  return samples;
}
