import type { ReactNode } from 'react';

/** Marker-drawn underline beneath a word or two; draws itself in on mount. */
export function Underline({ children, color = 'var(--bright)' }: { children: ReactNode; color?: string }) {
  return (
    <span className="scribble-u">
      {children}
      <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 9 C 40 4.500, 92 3.500, 138 5 S 188 8, 198 7" style={{ stroke: color }} />
      </svg>
    </span>
  );
}
