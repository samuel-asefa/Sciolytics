import { useCallback, useEffect, useRef, useState } from 'react';

/** Slider settings, kept in this browser. Ignores anything stored that isn't the right type. */
export function useSaved<T extends Record<string, number | boolean>>(key: string, initial: T): [T, (patch: Partial<T>) => void] {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(key) ?? '{}') as Record<string, unknown>;
      return Object.fromEntries(Object.entries(initial).map(([k, v]) => [k, typeof raw[k] === typeof v && (typeof v !== 'number' || Number.isFinite(raw[k])) ? raw[k] : v])) as T;
    } catch { return initial; }
  });
  const patch = useCallback((p: Partial<T>) => setState(s => ({ ...s, ...p })), []);
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* storage unavailable */ } }, [key, state]);
  return [state, patch];
}

/** Plays from 0 to 1. Null at rest. People who ask for less motion get the ending straight away. */
export function usePlay(seconds: number) {
  const [at, setAt] = useState<number | null>(null);
  const frame = useRef(0);
  const reset = useCallback(() => { cancelAnimationFrame(frame.current); setAt(null); }, []);
  const play = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setAt(1); return; }
    const from = performance.now();
    const tick = () => {
      const t = Math.min(1, (performance.now() - from) / (seconds * 1000));
      setAt(t);
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    setAt(0);
    frame.current = requestAnimationFrame(tick);
  }, [seconds]);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return { at, playing: at !== null && at < 1, play, reset };
}
