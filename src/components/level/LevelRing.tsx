import type { ReactNode } from 'react';
import { useLevel } from '../../lib/level/store';

/** Your level around your picture: the ring fills as you get closer to the next one */
export default function LevelRing({ children }: { children: ReactNode }) {
  const { level, ready } = useLevel();
  if (!ready) return children;
  return <span className="lv-ring" style={{ ['--share' as string]: level.share }}>{children}<span className="lv-ring-n" aria-hidden="true">{level.level}</span></span>;
}
