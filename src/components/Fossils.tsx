import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

const f = (n: number) => n.toFixed(1);
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

// ─── Specimens. Drawn from their real proportions, mostly by formula. ─────────

/** A shell grows by the same ratio every turn, so an ammonite is a logarithmic spiral. */
const Ammonite = (() => {
  const TURN = Math.PI * 2, END = TURN * 3.3, R = 53, GROW = 0.098;
  const r = (t: number) => R * Math.exp(GROW * (t - END));
  const at = (t: number, k = 1): [number, number] => [58 + Math.cos(t) * r(t) * k, 58 + Math.sin(t) * r(t) * k];
  const line = (from: number, to: number) => range(121).map(i => at(from + ((to - from) * i) / 120).map(f).join(' ')).join('L');
  const ribs: ReactNode[] = [];
  for (let t = END - 0.12; r(t) > 7; t -= 0.135) {
    const a = at(t - TURN, 1.06), b = at(t, 0.965), m = at(t - 0.1, 0.8);
    ribs.push(<path key={t} d={`M${a.map(f).join(' ')}Q${m.map(f).join(' ')} ${b.map(f).join(' ')}`} strokeWidth={f(r(t) * 0.05)} />);
  }
  return (
    <svg viewBox="0 0 120 116" aria-hidden="true" focusable="false">
      <path className="fo-bone" d={`M${line(END - TURN, END)}Z`} />
      <g className="fo-line" fill="none" strokeLinecap="round">{ribs}<path d={`M${line(1, END)}`} strokeWidth="2.600" /></g>
      <circle cx="58" cy="58" r="3" className="fo-dark" />
    </svg>
  );
})();

/** Knightia, the little herring that fills the Green River shale. */
const Fish = (() => {
  const N = 27;
  const spine = (t: number): [number, number] => [46 + t * 122, 47 - Math.sin(t * Math.PI) * 5];
  const back = (t: number) => 5 + 19 * Math.sin(Math.PI * Math.min(1, t * 0.82 + 0.16));
  return (
    <svg viewBox="0 0 216 92" aria-hidden="true" focusable="false">
      <path className="fo-bone" opacity="0.2" d="M8 48C24 24 62 14 104 20C140 25 162 36 176 42V48C158 60 128 74 92 76C54 77 24 68 8 48Z" />
      <g className="fo-bone-line" fill="none" strokeLinecap="round">
        {range(N).map(i => {
          const t = i / (N - 1), [x, y] = spine(t), h = back(t);
          return (
            <g key={i}>
              <path d={`M${f(x)} ${f(y)}Q${f(x + 3)} ${f(y - h * 0.6)} ${f(x + 9)} ${f(y - h)}`} strokeWidth="1.500" />
              <path d={t < 0.55 ? `M${f(x)} ${f(y)}C${f(x - 1)} ${f(y + h * 0.7)} ${f(x + 5)} ${f(y + h * 1.05)} ${f(x + 11)} ${f(y + h * 1.2)}` : `M${f(x)} ${f(y)}Q${f(x + 3)} ${f(y + h * 0.6)} ${f(x + 9)} ${f(y + h)}`} strokeWidth={t < 0.55 ? 1.9 : 1.5} />
            </g>
          );
        })}
        {range(8).map(i => <path key={i} d={`M170 ${f(44 + i * 0.5)}L${f(204 - Math.abs(3.5 - i) * 0.6 + (i < 4 ? 4 - i : i - 3) * 1.4)} ${f(i < 4 ? 18 + i * 7 : 48 + (i - 4) * 8)}`} strokeWidth="1.700" />)}
        {range(7).map(i => <path key={i} d={`M${f(98 + i * 4)} ${f(20 + i * 0.7)}L${f(108 + i * 3.6)} ${f(5 + i * 2.4)}`} strokeWidth="1.500" />)}
        {range(5).map(i => <path key={i} d={`M${f(96 + i * 3)} ${f(74 - i * 0.6)}L${f(105 + i * 2.6)} ${f(86 - i * 1.6)}`} strokeWidth="1.500" />)}
      </g>
      <g className="fo-bone">{range(N).map(i => { const [x, y] = spine(i / (N - 1)); return <rect key={i} x={f(x - 1.7)} y={f(y - 2.3)} width="3.400" height="4.600" rx="1.300" />; })}</g>
      <path className="fo-bone" d="M4 50C10 34 26 24 44 25C53 34 54 58 46 69C30 70 14 64 4 50Z" />
      <path className="fo-line" fill="none" strokeWidth="1.800" strokeLinecap="round" d="M5 51C12 53 19 53 25 50M37 30C32 42 32 56 38 67M44 29C41 42 41 56 45 66" />
      <circle cx="22" cy="41" r="6" className="fo-dark" /><circle cx="22" cy="41" r="2.400" className="fo-bone" />
    </svg>
  );
})();

const Trilobite = (
  <svg viewBox="0 0 96 134" aria-hidden="true" focusable="false">
    {/* tail shield, then thirteen segments that overlap toward the head */}
    <path className="fo-bone" d="M27 113C30 131 66 131 69 113C60 108 36 108 27 113Z" />
    <g fill="none" strokeLinecap="round">
      {range(13).map(k => {
        const i = 12 - k, y = 46 + i * 5.3, w = 40 * Math.sqrt(1 - (i / 17.5) ** 2);
        const d = `M${f(48 - w)} ${f(y + 6.5)}Q${f(48 - w * 0.82)} ${f(y - 0.5)} 38 ${f(y)}H58Q${f(48 + w * 0.82)} ${f(y - 0.5)} ${f(48 + w)} ${f(y + 6.5)}`;
        return <g key={i}><path d={d} className="fo-line" strokeWidth="5.600" /><path d={d} className="fo-bone-line" strokeWidth="3.800" /></g>;
      })}
    </g>
    {/* raised middle lobe */}
    {range(13).map(i => { const w = 20 - i * 0.75; return <rect key={i} x={f(48 - w / 2)} y={f(44 + i * 5.3)} width={f(w)} height="4.400" rx="2.100" className="fo-bone" />; })}
    <path className="fo-line" fill="none" strokeWidth="1.600" d="M37 47C38 76 40 98 42 112M59 47C58 76 56 98 54 112" />
    {/* head shield */}
    <path className="fo-bone" d="M4 57C-1 22 18 3 48 3S97 22 92 57C89 55 87 50 85 45C66 51 30 51 11 45C9 50 7 55 4 57Z" />
    <g className="fo-line" fill="none" strokeWidth="1.900" strokeLinecap="round"><path d="M36 45C32 26 37 15 48 15S64 26 60 45M39 26H44M38 34H44M57 26H52M58 34H52M12 38C16 20 28 10 48 9S80 20 84 38M34 30C27 32 20 38 16 45M62 30C69 32 76 38 80 45" /></g>
    <g className="fo-line" strokeWidth="1.600"><path className="fo-dark" d="M25 21C31 22 32 31 28 35C24 32 22 26 25 21ZM71 21C65 22 64 31 68 35C72 32 74 26 71 21Z" /></g>
  </svg>
);

/** Ferns survive as a film of carbon on split shale; each row of dots is a row of leaflets. */
const Fern = (() => {
  const stem = (t: number): [number, number] => [22 + t * 112, 92 - t * 70 - Math.sin(t * Math.PI) * 9];
  return (
    <svg viewBox="0 0 160 116" aria-hidden="true" focusable="false">
      <path className="fo-slab-edge" d="M10 26L46 6L122 4L154 32L150 88L112 113L34 111L6 80Z" strokeLinejoin="round" strokeWidth="6" />
      <path className="fo-slab" d="M10 23L46 3L122 1L154 29L150 84L112 108L34 106L6 76Z" strokeLinejoin="round" strokeWidth="6" />
      <g className="fo-carbon" fill="none" strokeLinecap="round">
        <path d={`M${range(20).map(i => stem(i / 19).map(f).join(' ')).join('L')}`} strokeWidth="2.200" />
        {range(11).map(i => {
          const t = 0.06 + i * 0.084, [x, y] = stem(t), len = 37 * (1 - t * 0.8) * Math.min(1, 0.72 + t * 2.4), w = 2.3 + len * 0.055;
          return <path key={i} strokeWidth={f(w)} strokeDasharray={`0 ${f(w * 1.02)}`} d={`M${f(x)} ${f(y)}Q${f(x + len * 0.02)} ${f(y - len * 0.6)} ${f(x + len * 0.34)} ${f(y - len * 0.98)}M${f(x)} ${f(y)}Q${f(x + len * 0.6)} ${f(y + len * 0.12)} ${f(x + len)} ${f(y + len * 0.02)}`} />;
        })}
      </g>
    </svg>
  );
})();

const Geode = (() => {
  const wob = (a: number, r: number) => r * (1 + 0.05 * Math.sin(a * 3 + 0.6) + 0.035 * Math.sin(a * 5));
  const ring = (r: number) => `M${range(48).map(i => { const a = (i / 48) * Math.PI * 2; return `${f(60 + Math.cos(a) * wob(a, r))} ${f(56 + Math.sin(a) * wob(a, r) * 0.92)}`; }).join('L')}Z`;
  const n = 19;
  return (
    <svg viewBox="0 0 120 112" aria-hidden="true" focusable="false">
      <path d={ring(53)} className="ge-crust" /><path d={ring(46)} className="ge-band-a" /><path d={ring(41)} className="ge-band-b" /><path d={ring(37)} className="ge-hollow" />
      {range(n).map(i => {
        const a = (i / n) * Math.PI * 2, half = 0.2, tip = 14 + ((i * 7) % 5) * 3.4;
        const p = (ang: number, r: number) => `${f(60 + Math.cos(ang) * r)} ${f(56 + Math.sin(ang) * r * 0.92)}`;
        const base = wob(a, 38);
        return (
          <g key={i} className={`ge-x${i % 3}`}>
            <path d={`M${p(a - half, base)}L${p(a - 0.1, tip + 5)}L${p(a, tip)}L${p(a, base)}Z`} />
            <path d={`M${p(a + half, base)}L${p(a + 0.1, tip + 5)}L${p(a, tip)}L${p(a, base)}Z`} className="ge-lit" />
          </g>
        );
      })}
    </svg>
  );
})();

const FINDS: { id: string; name: string; age: string; art: ReactNode }[] = [
  { id: 'fish', name: 'Knightia, a herring', age: 'Eocene, 50 million years old', art: Fish },
  { id: 'ammonite', name: 'Ammonite', age: 'Jurassic, 180 million years old', art: Ammonite },
  { id: 'geode', name: 'Geode', age: 'Quartz grown inside a gas bubble', art: Geode },
  { id: 'fern', name: 'Pecopteris, a tree fern', age: 'Carboniferous, 310 million years old', art: Fern },
  { id: 'trilobite', name: 'Elrathia, a trilobite', age: 'Cambrian, 505 million years old', art: Trilobite },
];

/** Slides a name tag sideways when its fossil is too close to the edge of the screen. */
const keepOnScreen = ({ currentTarget }: { currentTarget: HTMLElement }) => {
  const tag = currentTarget.querySelector<HTMLElement>('.fossil-tag');
  if (!tag) return;
  tag.style.marginLeft = '0px';
  const { left, right } = tag.getBoundingClientRect(), edge = 12;
  tag.style.marginLeft = `${Math.max(edge - left, 0) || Math.min(document.documentElement.clientWidth - edge - right, 0)}px`;
};

/** The bottom of the footer: five specimens to dig up, youngest nearest the surface. */
export default function Fossils() {
  const [found, setFound] = useState<string[]>([]);
  const dig = (id: string) => setFound(d => (d.includes(id) ? d : [...d, id]));
  return (
    <div className="pf-dig">
      {FINDS.map(s => (
        <button key={s.id} type="button" className={`fossil fossil-${s.id}${found.includes(s.id) ? ' is-found' : ''}`} onClick={() => dig(s.id)} onPointerEnter={keepOnScreen} onFocus={keepOnScreen} aria-label={`${s.name}. ${s.age}`}>
          <span className="fossil-art">{s.art}</span>
          <span className="fossil-tag"><b>{s.name}</b>{s.age}</span>
        </button>
      ))}
      <p className="pf-found">
        <span role="status">{found.length === 0 ? 'Pick one to dig it up' : `${found.length} of ${FINDS.length} dug up`}</span>
        {found.length === FINDS.length && <>. <Link to="/wiki/rocks-and-minerals">Read the Rocks and Minerals guide</Link></>}
      </p>
    </div>
  );
}
