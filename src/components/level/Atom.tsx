import { FAMILY_NAMES, shellsOf, type Element, type Family } from '../../lib/level/elements';

/** One colour per family of elements, readable behind white text and on both light and dark pages */
export const FAMILY_COLORS: Record<Family, string> = {
  nonmetal: '#2f7fc4', noble: '#8054c7', alkali: '#cf4a4f', alkaline: '#c56a17', metalloid: '#23856f', halogen: '#b0447f',
  transition: '#4a63c9', post: '#54789a', lanthanide: '#a8611f', actinide: '#7d7420',
};

/** The element as Bohr drew it, with the real number of electrons on each shell. `hole` keeps the shells clear of a tile in the middle. */
export function Atom({ n, color, size = 160, spin = true, hole = 0, className = '' }: { n: number; color: string; size?: number; spin?: boolean; hole?: number; className?: string }) {
  const shells = shellsOf(n), core = 13;
  const gap = hole ? Math.min(15, (95 - hole) / Math.max(1, shells.length - 1)) : Math.min(15, 78 / shells.length);
  const dot = (count: number) => Math.min(count > 18 ? 2.3 : count > 8 ? 2.8 : 3.6, gap * 0.4);
  return (
    <svg className={`atom${spin ? ' is-spinning' : ''} ${className}`} width={size} height={size} viewBox="0 0 200 200" aria-hidden="true" focusable="false" style={{ ['--el' as string]: color }}>
      {!hole && <><circle cx="100" cy="100" r={core} className="atom-core" /><circle cx="96" cy="96" r={core * 0.36} fill="#fff" opacity="0.65" /></>}
      {shells.map((count, i) => {
        const r = hole ? hole + gap * i : core + 6 + gap * (i + 1);
        return (
          <g key={i} className="atom-shell" style={{ animationDuration: `${16 + i * 9}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }}>
            <circle cx="100" cy="100" r={r} className="atom-ring" />
            {Array.from({ length: count }, (_, e) => {
              const a = (e / count) * Math.PI * 2 + i * 0.7;
              return <circle key={e} cx={(100 + Math.cos(a) * r).toFixed(2)} cy={(100 + Math.sin(a) * r).toFixed(2)} r={dot(count)} className="atom-e" />;
            })}
          </g>
        );
      })}
    </svg>
  );
}

/** An element the way it looks on the table */
export function ElementTile({ el, size = 'md', className = '' }: { el: Element; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  return (
    <span className={`el-tile is-${size} ${className}`} style={{ ['--el' as string]: FAMILY_COLORS[el.family] }} role="img" aria-label={`${el.name}, element ${el.n}, ${FAMILY_NAMES[el.family].toLowerCase()}`}>
      <span className="el-n">{el.n}</span><b>{el.symbol}</b>{size !== 'sm' && <span className="el-name">{el.name}</span>}
    </span>
  );
}
