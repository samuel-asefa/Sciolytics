import { Svg } from '../kit';
import type { DiagramSet } from './index';

const ring = (n: number, r: number, cx: number, cy: number, off = 0) =>
  Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + off; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });

/** One vascular bundle: phloem to the outside, xylem to the inside. */
const bundle = ([x, y]: number[], cx: number, cy: number, i: number) => {
  const a = (Math.atan2(y - cy, x - cx) * 180) / Math.PI;
  return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})`}><ellipse cx="4" rx="6" ry="6" fill="#4f9d58" /><ellipse cx="-4" rx="7" ry="6" fill="#d0633c" /></g>;
};

const scatter = [[0, 0], [22, 10], [-20, 14], [6, -26], [-8, 32], [34, -18], [-34, -12], [30, 34], [-30, 36], [-16, -40], [22, -46], [46, 8], [-48, 12], [4, 52], [48, -30], [-44, -34]];

const drawings: DiagramSet = {
  stems: () => (
    <Svg h={420} label="Four cross-sections: monocot stem, eudicot stem, monocot root and eudicot root">
      {[[120, 100], [360, 100], [120, 300], [360, 300]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="74" className="f-soft" stroke="var(--ev)" strokeWidth="3" />)}
      {scatter.map(([x, y], i) => bundle([120 + x, 100 + y], 120, 100, i))}
      {ring(9, 48, 360, 100).map((p, i) => bundle(p, 360, 100, i))}
      <circle cx="120" cy="300" r="44" fill="none" stroke="currentColor" strokeWidth="1.500" />
      {ring(10, 34, 120, 300).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6.500" fill="#d0633c" />)}
      {ring(10, 34, 120, 300, 0.314).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.500" fill="#4f9d58" />)}
      <circle cx="360" cy="300" r="34" fill="none" stroke="currentColor" strokeWidth="1.500" />
      <path d="M340 280L380 320M380 280L340 320" stroke="#d0633c" strokeWidth="13" strokeLinecap="round" />
      {[[360, 276], [384, 300], [360, 324], [336, 300]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#4f9d58" />)}
      <g textAnchor="middle"><text x="120" y="194">Monocot stem: scattered</text><text x="360" y="194">Eudicot stem: in a ring</text><text x="120" y="394">Monocot root: ring, pith</text><text x="360" y="394">Eudicot root: xylem X</text></g>
      <circle cx="176" cy="410" r="6" fill="#d0633c" /><text x="188" y="415">xylem</text><circle cx="250" cy="410" r="6" fill="#4f9d58" /><text x="262" y="415">phloem</text>
    </Svg>
  ),
  leaf: () => (
    <Svg h={300} label="Leaf cross-section with cuticle, epidermis, palisade and spongy mesophyll, vein and stoma">
      <rect x="20" y="30" width="300" height="7" fill="#e0c25a" />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={20 + i * 30} y="38" width="29" height="18" rx="4" className="f-soft" stroke="var(--ev)" strokeWidth="1.500" />)}
      {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={21 + i * 25} y="60" width="22" height="70" rx="9" className="f-mid" /><circle cx={28 + i * 25} cy="78" r="3.500" fill="#2f7d38" /><circle cx={36 + i * 25} cy="96" r="3.500" fill="#2f7d38" /><circle cx={28 + i * 25} cy="114" r="3.500" fill="#2f7d38" /></g>)}
      {[[40, 156], [80, 170], [48, 200], [92, 212], [126, 150], [250, 152], [290, 168], [232, 208], [276, 206], [306, 214]].map(([x, y]) => <g key={`${x}${y}`}><ellipse cx={x} cy={y} rx="18" ry="14" className="f-mid" /><circle cx={x - 5} cy={y - 3} r="3.500" fill="#2f7d38" /><circle cx={x + 6} cy={y + 3} r="3.500" fill="#2f7d38" /></g>)}
      <circle cx="184" cy="180" r="30" className="f-gray" stroke="var(--ev)" strokeWidth="2" />
      <path d="M160 176A25 25 0 0 1 208 176Z" fill="#d0633c" /><path d="M160 184A25 25 0 0 0 208 184Z" fill="#4f9d58" />
      {Array.from({ length: 10 }, (_, i) => i !== 4 && <rect key={i} x={20 + i * 30} y="234" width="29" height="18" rx="4" className="f-soft" stroke="var(--ev)" strokeWidth="1.500" />)}
      <ellipse cx="146" cy="243" rx="6" ry="10" fill="#2f7d38" /><ellipse cx="163" cy="243" rx="6" ry="10" fill="#2f7d38" />
      <text x="332" y="38">Cuticle</text><text x="332" y="56">Upper epidermis</text><text x="332" y="100">Palisade mesophyll</text>
      <text x="332" y="160">Spongy mesophyll</text><text x="332" y="184">(air spaces)</text><text x="332" y="248">Lower epidermis</text>
      <path className="l-m" d="M154 262V276" /><text x="154" y="290" textAnchor="middle">Stoma between two guard cells</text>
      <text x="332" y="214">Vein: xylem on top</text><path className="l-m" d="M328 208L212 190" />
    </Svg>
  ),
  flower: () => (
    <Svg h={330} label="Section through a flower showing stamen parts, carpel parts, petals and sepals">
      <path d="M240 226C150 220 96 150 110 70C170 84 226 140 240 226Z" fill="#f2a0c0" opacity="0.85" /><path d="M240 226C330 220 384 150 370 70C310 84 254 140 240 226Z" fill="#f2a0c0" opacity="0.85" />
      <path className="f-ev" d="M240 230C190 244 160 236 142 214C178 206 214 210 240 230ZM240 230C290 244 320 236 338 214C302 206 266 210 240 230Z" />
      <path className="l-ev" d="M240 238V310" style={{ strokeWidth: 9 }} />
      <path className="l" d="M226 214C210 170 202 140 198 104M254 214C270 170 278 140 282 104" />
      <ellipse cx="196" cy="94" rx="9" ry="16" fill="#e0a63a" /><ellipse cx="284" cy="94" rx="9" ry="16" fill="#e0a63a" />
      <path d="M240 60C250 60 252 70 246 74V150C262 166 266 200 250 224H230C214 200 218 166 234 150V74C228 70 230 60 240 60Z" fill="#8fc474" />
      <circle cx="233" cy="190" r="6" fill="#fff" /><circle cx="248" cy="190" r="6" fill="#fff" /><circle cx="240" cy="206" r="6" fill="#fff" />
      <text x="272" y="44">Stigma</text><path className="l-m" d="M268 40L250 60" />
      <text x="400" y="66">Anther</text><path className="l-m" d="M396 64L296 90" />
      <text x="400" y="136">Filament</text><path className="l-m" d="M396 132L280 138" />
      <text x="20" y="120">Style</text><path className="l-m" d="M54 116L232 116" />
      <text x="20" y="196">Ovary</text><path className="l-m" d="M62 192H222" />
      <text x="400" y="196">Ovule</text><path className="l-m" d="M396 192H256" />
      <text x="20" y="60">Petal</text><path className="l-m" d="M58 58L116 86" />
      <text x="20" y="250">Sepal</text><path className="l-m" d="M62 244L152 222" />
      <text x="262" y="290">Receptacle and stalk</text><path className="l-m" d="M258 284L246 262" />
    </Svg>
  ),
};

export default drawings;
