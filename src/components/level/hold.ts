import { useEffect, useSyncExternalStore } from 'react';

/** Big celebrations wait while anything holds them, so nothing covers a running clock. */
let holding = 0;
const listeners = new Set<() => void>();
const change = (by: number) => { holding += by; listeners.forEach(l => l()); };

/** How long the result stays in view before anything pops up over it */
const SETTLE = 1600;
export function useHold(on: boolean) {
  useEffect(() => { if (!on) return; change(1); return () => { setTimeout(() => change(-1), SETTLE); }; }, [on]);
}
export const useHeld = () => useSyncExternalStore(cb => { listeners.add(cb); return () => { listeners.delete(cb); }; }, () => holding > 0);
