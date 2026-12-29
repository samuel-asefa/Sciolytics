import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { readSavedDivision, type Division } from './division';

const KEY = 'sciolytics:rules-division';
const read = (): Division | null => {
  try { const v = localStorage.getItem(KEY); return v === 'B' || v === 'C' ? v : null; } catch { return null; }
};

/** Which manual the rules pages show: the last one picked here, else the student's own division. */
export function useRulesDivision(): [Division, (d: Division) => void] {
  const { currentUser } = useAuth();
  const [division, setDivision] = useState<Division>(() => read() ?? 'C');
  useEffect(() => {
    const own = !read() && currentUser ? readSavedDivision(currentUser.uid) : null;
    if (own) setDivision(own);
  }, [currentUser]);
  const pick = useCallback((d: Division) => {
    setDivision(d);
    try { localStorage.setItem(KEY, d); } catch { /* storage unavailable */ }
  }, []);
  return [division, pick];
}
