import type { ReactNode } from 'react';
import { LEAGUES } from '../../lib/level/league';

const chevrons = (n: number) => Array.from({ length: n }, (_, i) => <path key={i} d={`M33 ${47 + i * 12 - (n - 1) * 6}L48 ${37 + i * 12 - (n - 1) * 6}L63 ${47 + i * 12 - (n - 1) * 6}`} fill="none" stroke="#fff" strokeWidth="6.500" strokeLinecap="round" strokeLinejoin="round" />);
/** One, two and three stripes, then a star, then a cut diamond */
const MARK: ReactNode[] = [
  chevrons(1), chevrons(2), chevrons(3),
  <path d="M48 25L54.500 38.500L69 40.500L58.500 50.500L61 65L48 58L35 65L37.500 50.500L27 40.500L41.500 38.500Z" fill="#fff" strokeLinejoin="round" />,
  <><path d="M36 30H60L70 42L48 68L26 42Z" fill="#fff" /><path d="M26 42H70M36 30L42 42L48 68L54 42L60 30" fill="none" stroke="#2f7fc4" strokeWidth="2.600" strokeLinejoin="round" /></>,
];

/** The shield for a league */
export default function LeagueBadge({ tier, size = 72, locked = false }: { tier: number; size?: number; locked?: boolean }) {
  const l = LEAGUES[tier];
  return (
    <svg className={`league-badge${locked ? ' is-locked' : ''}`} width={size} height={size} viewBox="0 0 96 96" aria-hidden="true" focusable="false">
      <path d="M48 5C58 12 70 15 82 15C85 15 87 17 87 20V46C87 68 70 83 48 92C26 83 9 68 9 46V20C9 17 11 15 14 15C26 15 38 12 48 5Z" fill={l.dark} />
      <path d="M48 12C57 18 68 21 80 21.500V46C80 64 66 77 48 85C30 77 16 64 16 46V21.500C28 21 39 18 48 12Z" fill={l.color} />
      <path d="M48 12C57 18 68 21 80 21.500V46C80 64 66 77 48 85Z" fill={l.dark} opacity="0.28" />
      {MARK[tier]}
    </svg>
  );
}
