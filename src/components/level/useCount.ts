import { useEffect, useState } from 'react';

export const lessMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Counts up to a number once. Jumps straight there when motion is off. */
export function useCount(to: number, ms = 900, from = 0): number {
  const [v, setV] = useState(() => (lessMotion() ? to : from));
  useEffect(() => {
    if (lessMotion() || document.hidden) { setV(to); return; }
    let frame = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      setV(Math.round(from + (to - from) * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [to, ms, from]);
  return v;
}
