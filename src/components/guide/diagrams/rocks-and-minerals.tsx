import { Arrow, Lines, Svg, line } from '../kit';
import type { DiagramSet } from './index';

/** Silica tetrahedron seen from above. */
const T = ({ x, y, r = 14, up = true }: { x: number; y: number; r?: number; up?: boolean }) => {
  const s = up ? 1 : -1;
  return <g><path d={line([[x, y - r * s], [x + r * 0.87, y + r * 0.5 * s], [x - r * 0.87, y + r * 0.5 * s]]) + 'Z'} className="f-mid" stroke="var(--ev)" strokeWidth="2" strokeLinejoin="round" /><circle cx={x} cy={y} r="2.500" className="f-ink" /></g>;
};
const chain = (x: number, y: number, n: number, first = true) => Array.from({ length: n }, (_, i) => <T key={i} x={x + i * 12.2} y={y + ((i % 2 === 0) === first ? 0 : -7)} up={(i % 2 === 0) === first} />);
const rows: [string, string, string, string][] = [['Coarse (slow, deep)', 'Granite', 'Diorite', 'Gabbro'], ['Fine (fast, surface)', 'Rhyolite', 'Andesite', 'Basalt'], ['Glass or bubbles', 'Pumice, obsidian', '', 'Scoria']];
const shade = ['#ead9d2', '#a9a9ad', '#4a4d52'];

const drawings: DiagramSet = {
  silicates: () => (
    <Svg h={270} label="Silicate structures: isolated, paired, ring, single chain, double chain and sheet">
      <T x={76} y={66} r={24} />
      <T x={218} y={66} r={18} /><T x={250} y={57} r={18} up={false} />
      {Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2; return <g key={i} transform={`translate(${(396 + Math.cos(a) * 26).toFixed(1)} ${(60 + Math.sin(a) * 26).toFixed(1)}) rotate(${i * 60 + 90})`}><T x={0} y={0} /></g>; })}
      {chain(40, 190, 7)}{chain(204, 176, 7, false)}{chain(204, 199, 7)}
      {[164, 185, 206].map((y, i) => <g key={y}>{chain(360, y, 7, i % 2 === 0)}</g>)}
      <g textAnchor="middle"><text x="76" y="118">Isolated</text><text x="236" y="118">Pairs</text><text x="396" y="118">Rings</text><text x="76" y="236">Single chain</text><text x="240" y="236">Double chain</text><text x="396" y="236">Sheet</text>
        <text className="t-s t-m" x="76" y="134">olivine, garnet</text><text className="t-s t-m" x="236" y="134">epidote</text><text className="t-s t-m" x="396" y="134">beryl, tourmaline</text><text className="t-s t-m" x="76" y="252">augite</text><text className="t-s t-m" x="240" y="252">hornblende</text><text className="t-s t-m" x="396" y="252">mica, talc</text></g>
    </Svg>
  ),
  cleavage: () => (
    <Svg h={250} label="Cleavage in one, two, three and four directions">
      <g className="f-soft" stroke="var(--ev)" strokeWidth="2" strokeLinejoin="round">
        {[0, 1, 2, 3].map(i => <path key={i} d={`M24 ${70 + i * 9}L64 ${52 + i * 9}L112 ${64 + i * 9}L72 ${84 + i * 9}Z`} />)}
        <path d="M142 60L162 44H216L196 60ZM142 60H196V106H142ZM196 60L216 44V90L196 106Z" />
        <path d="M262 60L282 44H328L308 60ZM262 60H308V106H262ZM308 60L328 44V90L308 106Z" />
        <path d="M372 104L388 56H448L432 104ZM388 56L400 42H460L448 56ZM448 56L460 42L444 90L432 104Z" />
        <path d="M150 206L170 160H224L204 206ZM170 160L184 150H238L224 160ZM224 160L238 150L218 196L204 206Z" />
        <path d="M296 148L330 182L296 216L262 182ZM296 148L306 186L296 216M262 182L306 186L330 182" />
        <path d="M380 210C376 180 394 154 424 152C454 156 464 184 452 210C430 220 400 220 380 210Z" />
      </g>
      <path d="M392 200C392 180 404 168 424 166M404 204C404 190 412 182 426 180M418 206C418 198 422 194 430 194" className="l-m" />
      <g textAnchor="middle" className="t-s"><text className="t-s" x="68" y="126">1: mica</text><text className="t-s" x="178" y="126">2 at 90°: feldspar</text><text className="t-s" x="294" y="126">3 at 90°: halite</text><text className="t-s" x="416" y="126">3, slanted: calcite</text>
        <text className="t-s" x="190" y="230">2 at 56° and 124°:</text><text className="t-s" x="190" y="245">hornblende</text><text className="t-s" x="296" y="236">4: fluorite</text><text className="t-s" x="418" y="236">none: quartz</text></g>
      <Lines x={18} y={176} t={['Look for flat,', 'shiny, repeated', 'steps.']} c="t-s" />
    </Svg>
  ),
  igneous: () => (
    <Svg h={250} label="Igneous rock chart by composition and grain size">
      <g textAnchor="middle"><text className="t-b" x="196" y="22">Felsic</text><text className="t-b" x="300" y="22">Intermediate</text><text className="t-b" x="410" y="22">Mafic</text></g>
      {rows.map(([name, ...cells], r) => (
        <g key={name}><Lines x={8} y={66 + r * 58} t={name.includes('(') ? [name.split(' (')[0], name.split(' (')[1].replace(')', '')] : ['Glass or', 'bubbles']} c="t-s" />
          {cells.map((c, i) => c && <g key={i}><rect x={144 + i * 108} y={34 + r * 58} width="104" height="54" rx="6" fill={shade[i]} /><Lines x={196 + i * 108} y={c.includes(',') ? 57 + r * 58 : 66 + r * 58} t={c.split(', ')} c={i === 2 ? 't-w' : 't-d'} anchor="middle" gap={16} /></g>)}</g>
      ))}
      <Arrow x1={150} y1={222} x2={462} y2={222} /><text className="t-s" x="150" y="242">more silica, lighter</text><text className="t-s" x="462" y="242" textAnchor="end">more iron and magnesium</text>
    </Svg>
  ),
};

export default drawings;
