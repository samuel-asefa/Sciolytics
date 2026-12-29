import { useId } from 'react';

export type BunsenMood = 'happy' | 'wow' | 'think' | 'sleep' | 'cheer';

interface BunsenProps {
  size?: number;
  mood?: BunsenMood;
  className?: string;
  /** Ground shadow; off for tight spots such as chat avatars. */
  shadow?: boolean;
  /** Accessible label; omitted = decorative. */
  label?: string;
  /** How full he is, 0 to 1. Leave out for his usual two thirds. */
  level?: number;
}

const NIGHT = '#15183f';

/** Two big glossy eyes and a small mouth, shared by the whole cast. */
export function Face({ cx, cy, mood, s = 1, gap = 12 }: { cx: number; cy: number; mood: BunsenMood; s?: number; gap?: number }) {
  const closed = mood === 'sleep' || mood === 'cheer';
  const look = mood === 'think' ? { x: 1.6, y: -2.4 } : { x: -1.6, y: -2.2 };
  const eye = (x: number) => closed ? (
    <path
      key={x}
      d={mood === 'cheer' ? `M${x - 5.6} 2 Q${x} -6 ${x + 5.6} 2` : `M${x - 5.6} -1 Q${x} 5 ${x + 5.6} -1`}
      fill="none" stroke={NIGHT} strokeWidth="3.4" strokeLinecap="round"
    />
  ) : (
    <g key={x}>
      <ellipse cx={x} cy="0" rx={mood === 'wow' ? 6.6 : 5.8} ry={mood === 'wow' ? 8.6 : 7.4} fill={NIGHT} />
      <circle cx={x + look.x} cy={look.y} r="2.5" fill="#fff" />
      <circle cx={x - look.x * 0.9} cy={3.2} r="1.2" fill="#fff" opacity="0.8" />
    </g>
  );
  return (
    <g className="cast-face" transform={`translate(${cx} ${cy}) scale(${s})`}>
      <ellipse cx={-gap - 8.5} cy="8" rx="4.6" ry="2.8" fill="#ff7fa5" opacity="0.5" />
      <ellipse cx={gap + 8.5} cy="8" rx="4.6" ry="2.8" fill="#ff7fa5" opacity="0.5" />
      <g className="cast-eyes">{eye(-gap)}{eye(gap)}</g>
      {mood === 'happy' && <path d="M-4 8.6 Q0 12.6 4 8.6" fill="none" stroke={NIGHT} strokeWidth="2.6" strokeLinecap="round" />}
      {mood === 'cheer' && <path d="M-5 6.4 Q0 16 5 6.4 Z" fill={NIGHT} />}
      {mood === 'wow' && <ellipse cx="0" cy="11.4" rx="3" ry="3.8" fill={NIGHT} />}
      {mood === 'think' && <path d="M-2.6 10.6 Q1.4 8.4 4.6 10" fill="none" stroke={NIGHT} strokeWidth="2.6" strokeLinecap="round" />}
      {mood === 'sleep' && <ellipse cx="0" cy="10" rx="2" ry="1.6" fill={NIGHT} />}
    </g>
  );
}

const BODY = 'M48 18V41C48 47.5 45.6 51.8 42.2 57L20.6 89.6C11.2 104 18.4 118 35 118H85C101.6 118 108.8 104 99.4 89.6L77.8 57C74.4 51.8 72 47.5 72 41V18Z';

/**
 * Bunsen, the Sciolytics lab mascot: a chubby Erlenmeyer flask filled with the
 * active theme colour, with a gold bubble that never quite leaves the neck.
 */
export default function Bunsen({ size = 120, mood = 'happy', className = '', shadow = true, label, level }: BunsenProps) {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      className={`cast bunsen mood-${mood} ${className}`}
      width={size}
      height={size * (128 / 120)}
      viewBox="0 0 120 128"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <clipPath id={`b-${id}`}><path d={BODY} /></clipPath>
        <linearGradient id={`g-${id}`} x1="30" y1="16" x2="92" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: 'color-mix(in srgb, var(--bright) 22%, #fff)' }} />
          <stop offset="1" style={{ stopColor: 'color-mix(in srgb, var(--bright) 52%, #fff)' }} />
        </linearGradient>
        <linearGradient id={`l-${id}`} x1="22" y1="66" x2="98" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: 'color-mix(in srgb, var(--accent-2) 72%, #fff)' }} />
          <stop offset="0.55" style={{ stopColor: 'var(--bright)' }} />
          <stop offset="1" style={{ stopColor: 'color-mix(in srgb, var(--primary-color) 78%, var(--bright))' }} />
        </linearGradient>
      </defs>

      {shadow && <ellipse cx="60" cy="121" rx="46" ry="6.5" className="cast-shadow" />}

      <path d={BODY} fill={`url(#g-${id})`} />
      <g clipPath={`url(#b-${id})`}>
        {/* a few drops at 0, up to the neck at 1 */}
        <g className="bunsen-liquid" style={level === undefined ? undefined : { transform: `translateY(${31 - Math.max(0, Math.min(1, level)) * 52}px)` }}>
        <path d="M0 71C14 64 27 75 43 70.5C60 65.6 72 76 90 70C104 65.4 112 71 124 69V160H0Z" fill={`url(#l-${id})`} />
        <path d="M0 71C14 64 27 75 43 70.5C60 65.6 72 76 90 70C104 65.4 112 71 124 69V74C112 76 104 70.4 90 75C72 81 60 70.6 43 75.5C27 80 14 69 0 76Z" fill="#fff" opacity="0.38" />
        </g>
        <path d="M14 118C22 105 38 111 60 111C82 111 98 105 106 118V128H14Z" style={{ fill: 'var(--primary-color)' }} opacity="0.35" />
        <circle cx="30" cy="103" r="3" fill="#fff" opacity="0.42" />
        <circle cx="88" cy="80" r="2.4" fill="#fff" opacity="0.5" />
        <circle cx="82" cy="106" r="3.6" fill="#fff" opacity="0.3" />
      </g>
      {/* gloss */}
      <path d="M41 62.5C36 70 31.5 76.6 28 82.4C26.6 84.8 29.6 87 31.6 84.8C36.6 79 42.6 71 46 65.4C48 62 43.4 59 41 62.5Z" fill="#fff" opacity="0.75" />
      <rect x="52" y="24" width="4.6" height="17" rx="2.3" fill="#fff" opacity="0.7" />
      {/* rim */}
      <rect x="41" y="8" width="38" height="13" rx="6.5" style={{ fill: 'color-mix(in srgb, var(--bright) 34%, #fff)' }} />
      <rect x="45" y="10.6" width="20" height="3.6" rx="1.8" fill="#fff" opacity="0.8" />
      <circle cx="62" cy="33" r="5" fill="#ffc53d" />
      <circle cx="60.4" cy="31.4" r="1.6" fill="#fff" opacity="0.85" />

      <Face cx={60} cy={90} mood={mood} />

      {mood === 'sleep' && (
        <g style={{ fill: 'var(--bright)' }} fontFamily="var(--font-display)" fontWeight="700">
          <text x="86" y="26" fontSize="17">z</text>
          <text x="98" y="13" fontSize="12">z</text>
        </g>
      )}
      {mood === 'cheer' && (
        <g>
          <path d="M16 34l3.4 7.6 7.6 3.4-7.6 3.4L16 56l-3.4-7.6L5 45l7.6-3.4z" fill="#ffc53d" />
          <path d="M103 40l2.4 5.2 5.2 2.4-5.2 2.4-2.4 5.2-2.4-5.2-5.2-2.4 5.2-2.4z" style={{ fill: 'var(--accent-2)' }} />
        </g>
      )}
    </svg>
  );
}

export type BuddyKind = 'beaker' | 'quartz' | 'sprout';

/** Bunsen's lab partners, for scenes and avatars. */
export function Buddy({ kind, size = 90, mood = 'happy', className = '', shadow = true }: { kind: BuddyKind; size?: number; mood?: BunsenMood; className?: string; shadow?: boolean }) {
  const id = useId().replace(/:/g, '');
  const grad = (a: string, b: string, c: string) => (
    <linearGradient id={`k-${id}`} x1="20" y1="10" x2="96" y2="112" gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor={a} /><stop offset="0.5" stopColor={b} /><stop offset="1" stopColor={c} />
    </linearGradient>
  );
  return (
    <svg className={`cast buddy ${className}`} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      {shadow && <ellipse cx="60" cy="112" rx="44" ry="6" className="cast-shadow" />}
      {kind === 'beaker' && (
        <>
          <defs>{grad('#ffe0ee', '#fba6cc', '#ee6fa9')}</defs>
          <path d="M22 30C16 30 13 26 16 21C17.4 18.6 20 18 23 18H98C104 18 106 24 102 28C99 31 98 34 98 38V92C98 103 91 110 80 110H40C29 110 22 103 22 92Z" fill={`url(#k-${id})`} />
          <path d="M22 54C34 48 46 59 60 54C74 49 86 59 98 53V92C98 103 91 110 80 110H40C29 110 22 103 22 92Z" fill="#e85c9c" opacity="0.55" />
          <path d="M84 38H92M86 46H92" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <rect x="30" y="28" width="5" height="20" rx="2.5" fill="#fff" opacity="0.75" />
          <Face cx={60} cy={80} mood={mood} s={0.96} />
        </>
      )}
      {kind === 'quartz' && (
        <>
          <defs>{grad('#ffe9c9', '#ffb978', '#f08a4b')}</defs>
          <path d="M24 60L40 24C43 17 50 13 57 14L69 16C75 17 79 21 81 27L98 66C101 73 100 80 96 86L87 101C83 107 77 110 70 110H46C39 110 33 107 29 101L21 86C17 79 18 71 24 60Z" fill={`url(#k-${id})`} />
          <path d="M57 14L46 52L22 74C20 68 21 64 24 60L40 24C43 17 50 13 57 14Z" fill="#fff" opacity="0.34" />
          <path d="M57 14L69 16C75 17 79 21 81 27L74 54L46 52Z" fill="#fff" opacity="0.18" />
          <path d="M81 27L98 66C100 70 100 74 99 78L74 54Z" fill="#c8552a" opacity="0.22" />
          <Face cx={59} cy={80} mood={mood} s={0.94} />
        </>
      )}
      {kind === 'sprout' && (
        <>
          <defs>{grad('#e2f9c6', '#9fdc6d', '#57b25a')}</defs>
          <path d="M58 34C56 22 60 12 70 6" stroke="#4f9a4e" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M68 8C78 -2 94 0 100 6C94 18 80 20 68 8Z" fill="#6cc562" />
          <path d="M59 22C50 10 34 12 28 18C34 30 50 32 59 22Z" fill="#8bd86f" />
          <path d="M60 30C84 30 101 48 101 72C101 96 84 110 60 110C36 110 19 96 19 72C19 48 36 30 60 30Z" fill={`url(#k-${id})`} />
          <path d="M32 56C37 46 45 40 53 38" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" />
          <Face cx={60} cy={76} mood={mood} />
        </>
      )}
    </svg>
  );
}
