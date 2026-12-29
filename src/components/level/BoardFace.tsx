import type { ReactNode } from 'react';
import Bunsen, { Buddy, Face } from '../Bunsen';
import { FACES } from '../../lib/level/names';

const BG = ['#d8efff', '#ffe3ee', '#ffeeda', '#e6f8d6', '#dfe4ff', '#ffe2d6', '#e2f4ee', '#f1e6ff', '#ffe0ec', '#eee7da', '#dceaf7', '#e4e0f5'];

/** The other eight, drawn like Bunsen's crew */
const CREW: Record<number, ReactNode> = {
  4: <><path d="M64 66C80 40 96 24 114 10C102 34 92 52 82 76Z" fill="#ffd35c" /><path d="M54 48C70 30 88 18 108 8C92 24 78 42 70 60Z" fill="#8fd0ff" /><circle cx="48" cy="74" r="35" fill="#5fa8f5" /><path d="M20 62C24 50 34 42 46 41" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" /><Face cx={48} cy={76} mood="happy" /></>,
  5: <><path d="M46 24C42 10 58 14 56 2C70 8 76 14 72 26Z" fill="#ffc53d" /><path d="M40 28H80L108 100C110 107 106 112 99 112H21C14 112 10 107 12 100Z" fill="#a9654d" /><path d="M40 28H80L86 44C78 54 72 40 64 50C56 60 50 42 34 46Z" fill="#f0642f" /><Face cx={60} cy={82} mood="cheer" /></>,
  6: <><path d="M20 92V104M42 98V110M78 98V110M100 92V104" stroke="#6f9f8a" strokeWidth="12" strokeLinecap="round" /><path d="M14 66C14 40 36 26 60 26C84 26 106 40 106 66C106 90 86 102 60 102C34 102 14 90 14 66Z" fill="#9fd0b8" /><path d="M34 34C30 52 30 78 36 96M86 34C90 52 90 78 84 96" stroke="#6f9f8a" strokeWidth="3.600" fill="none" strokeLinecap="round" /><Face cx={60} cy={62} mood="happy" /></>,
  7: <><circle cx="60" cy="60" r="36" fill="#e9b872" /><path d="M27 46C44 40 76 40 93 46M25 74C44 80 76 80 95 74" stroke="#cf9448" strokeWidth="5" fill="none" /><path d="M24 58C4 72 4 86 26 84C54 82 104 60 112 42C116 32 108 28 93 34" stroke="#8054c7" strokeWidth="7" fill="none" strokeLinecap="round" /><Face cx={60} cy={56} mood="happy" /></>,
  8: <><path d="M24 78C10 92 18 108 28 100M42 88C36 108 50 114 54 102M78 88C84 108 70 114 66 102M96 78C110 92 102 108 92 100" stroke="#d95a86" strokeWidth="12" strokeLinecap="round" fill="none" /><path d="M60 12C88 12 102 32 102 56C102 80 86 92 60 92C34 92 18 80 18 56C18 32 32 12 60 12Z" fill="#f283a8" /><circle cx="40" cy="28" r="5" fill="#f9b4cb" /><circle cx="54" cy="22" r="3" fill="#f9b4cb" /><Face cx={60} cy={62} mood="wow" /></>,
  9: <><path d="M60 10C92 10 104 34 104 62C104 92 84 112 60 112C36 112 16 92 16 62C16 34 28 10 60 10Z" fill="#8a7358" /><path d="M18 66H102M20 80H100M28 94H92" stroke="#6b573f" strokeWidth="4" /><path d="M44 66V108M76 66V108" stroke="#6b573f" strokeWidth="4" /><path d="M60 10C92 10 103 32 104 60H16C17 32 28 10 60 10Z" fill="#b09673" /><Face cx={60} cy={42} mood="happy" /></>,
  10: <><rect x="26" y="78" width="68" height="36" rx="16" fill="#e7edf5" /><circle cx="60" cy="54" r="42" fill="#fff" /><circle cx="60" cy="54" r="42" fill="none" stroke="#c5d1df" strokeWidth="4" /><rect x="28" y="30" width="64" height="48" rx="24" fill="#24406b" /><rect x="34" y="35" width="52" height="38" rx="19" fill="#ffd9bd" /><Face cx={60} cy={53} mood="happy" s={0.86} /><rect x="50" y="92" width="20" height="12" rx="4" fill="#4f7fe0" /></>,
  11: <><ellipse cx="60" cy="62" rx="56" ry="17" fill="#ffb14a" transform="rotate(-14 60 62)" /><circle cx="60" cy="60" r="36" fill="#1d1a3a" /><circle cx="60" cy="60" r="36" fill="none" stroke="#ffd98a" strokeWidth="4" /><path d="M8 76C30 92 84 80 112 48C108 70 78 92 44 92C26 92 12 86 8 76Z" fill="#ff8a3d" /><g transform="translate(60 56)"><ellipse cx="-12" rx="6" ry="7.500" fill="#fff" /><ellipse cx="12" rx="6" ry="7.500" fill="#fff" /><circle cx="-10.500" cy="1" r="3.200" fill="#1d1a3a" /><circle cx="13.500" cy="1" r="3.200" fill="#1d1a3a" /><path d="M-4 10Q0 14 4 10" stroke="#fff" strokeWidth="2.600" fill="none" strokeLinecap="round" /></g></>,
};

/** The round picture next to a name on the boards */
export default function BoardFace({ face, size = 40, locked = false }: { face: number; size?: number; locked?: boolean }) {
  const i = FACES[face] ? face : 0, inner = size * 0.76;
  return (
    <span className={`board-face${locked ? ' is-locked' : ''}`} style={{ width: size, height: size, background: BG[i] }} aria-hidden="true">
      {i === 0 ? <Bunsen size={inner * 0.9} shadow={false} /> : i < 4 ? <Buddy kind={(['beaker', 'quartz', 'sprout'] as const)[i - 1]} size={inner} shadow={false} /> : <svg className="cast" width={inner} height={inner} viewBox="0 0 120 120" focusable="false">{CREW[i]}</svg>}
    </span>
  );
}
