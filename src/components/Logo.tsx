import { useId } from 'react';

interface LogoMarkProps {
  size?: number;
  className?: string;
}

/** Chubby flask silhouette, shared by the mark, the favicon and Bunsen. */
const FLASK =
  'M19.2 7.5V16C19.2 18.6 18.3 20.4 17 22.4L8.2 35.6C4.4 41.4 7.3 47 14 47H34C40.7 47 43.6 41.4 39.8 35.6L31 22.4C29.7 20.4 28.8 18.6 28.8 16V7.5Z';

/**
 * The Sciolytics mark: Bunsen, reduced to a flask and two eyes. Filled with the
 * active theme colour so it follows the palette someone picks.
 */
export function LogoMark({ size = 30, className }: LogoMarkProps) {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`m-${id}`}><path d={FLASK} /></clipPath>
        <linearGradient id={`g-${id}`} x1="8" y1="22" x2="40" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: 'var(--accent-2, #2cc7d6)' }} />
          <stop offset="0.5" style={{ stopColor: 'var(--bright, #4facf3)' }} />
          <stop offset="1" style={{ stopColor: 'var(--primary-color, #1f78c8)' }} />
        </linearGradient>
      </defs>
      <path d={FLASK} style={{ fill: 'color-mix(in srgb, var(--bright, #4facf3) 40%, #fff)' }} />
      <path clipPath={`url(#m-${id})`} d="M0 27C6 24 11.500 28.500 18 26.500C25 24.300 30 29 37 26.500C42 24.700 45 27 48 26V48H0Z" fill={`url(#g-${id})`} />
      <rect x="16" y="1.500" width="16" height="7" rx="3.500" style={{ fill: 'color-mix(in srgb, var(--bright, #4facf3) 58%, #fff)' }} />
      <circle cx="24" cy="15.500" r="2.500" fill="#ffc53d" />
      <ellipse cx="18.600" cy="36" rx="3" ry="4" fill="#15183f" />
      <ellipse cx="29.400" cy="36" rx="3" ry="4" fill="#15183f" />
      <circle cx="17.700" cy="34.600" r="1.350" fill="#fff" />
      <circle cx="28.500" cy="34.600" r="1.350" fill="#fff" />
    </svg>
  );
}

export default function Logo({ size = 30, showText = true }: { size?: number; showText?: boolean }) {
  return (
    <span className="brand">
      <LogoMark size={size} />
      {showText && <span className="brand-text">Sciolytics</span>}
    </span>
  );
}
