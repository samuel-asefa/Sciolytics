import { Arrow, Lines, Svg } from '../kit';
import type { DiagramSet } from './index';

const fat = '#f5e3a8', water = '#cfe6f2', cas = '#e8e2d2';
const dots = (n: number, cx: number, cy: number, r: number, seed: number, flat = 1) =>
  Array.from({ length: n }, (_, i) => { const a = i * 2.39996 + seed, d = Math.sqrt((i + 0.5) / n) * r; return [cx + Math.cos(a) * d, cy + Math.sin(a) * d * flat]; });

const drawings: DiagramSet = {
  milk: () => (
    <Svg h={250} label="Milk as a solution of lactose, a colloid of casein micelles and an emulsion of fat globules">
      <circle cx="130" cy="110" r="96" fill={water} stroke="var(--ev)" strokeWidth="2.500" />
      {dots(7, 130, 110, 74, 0.4).map(([x, y], i) => <circle key={`f${i}`} cx={x} cy={y} r="13" fill={fat} stroke="#d9b94a" strokeWidth="1.500" />)}
      {dots(14, 130, 110, 84, 2.1).map(([x, y], i) => <g key={`c${i}`}>{dots(5, x, y, 4, i).map(([a, b], k) => <circle key={k} cx={a} cy={b} r="3" fill={cas} stroke="#a89f86" strokeWidth="1" />)}</g>)}
      {dots(26, 130, 110, 90, 4.3).map(([x, y], i) => <circle key={`l${i}`} cx={x} cy={y} r="1.800" fill="#6b8fa5" />)}
      {[['Fat globules: emulsion', fat, 24, '#d9b94a'], ['Casein micelles: colloid', cas, 70, '#a89f86'], ['Lactose and salts: solution', '#6b8fa5', 116, '#6b8fa5']].map(([t, c, y, s]) => (
        <g key={String(t)}><circle cx="256" cy={+y} r="10" fill={String(c)} stroke={String(s)} strokeWidth="1.500" /><text x="276" y={+y + 5}>{t}</text></g>
      ))}
      <Lines x={256} y={170} t={['All three scatter light,', 'so milk looks white.']} c="t-s" />
    </Svg>
  ),
  icecream: () => (
    <Svg h={260} label="Inside ice cream: ice crystals, air bubbles, fat globules and unfrozen syrup">
      <rect x="16" y="16" width="448" height="150" rx="12" fill="#f3e2d6" stroke="var(--ev)" strokeWidth="2" />
      {dots(9, 164, 90, 128, 0.2, 0.42).map(([x, y], i) => <path key={`i${i}`} d={`M${x} ${y - 16}L${x + 13} ${y - 4}L${x + 9} ${y + 14}L${x - 9} ${y + 14}L${x - 13} ${y - 4}Z`} fill="#bcdcee" stroke="#7fb2d9" strokeWidth="1.500" />)}
      {dots(11, 300, 90, 150, 1.7, 0.4).map(([x, y], i) => <circle key={`a${i}`} cx={x} cy={y} r="11" fill="#fff" stroke="#c9b6a8" strokeWidth="1.500" />)}
      {dots(34, 240, 90, 212, 3.3, 0.33).map(([x, y], i) => <circle key={`g${i}`} cx={x} cy={y} r="3.500" fill={fat} stroke="#d9b94a" />)}
      {[['Ice crystals', '#bcdcee', 40, '#7fb2d9'], ['Air bubbles', '#fff', 190, '#c9b6a8'], ['Fat globules', fat, 330, '#d9b94a']].map(([t, c, x, s]) => (
        <g key={String(t)}><circle cx={+x} cy="200" r="9" fill={String(c)} stroke={String(s)} strokeWidth="1.500" /><text x={+x + 16} y="205">{t}</text></g>
      ))}
      <Lines x={240} y={228} t={['Between them sits syrup that never fully freezes,', 'because sugar lowers the freezing point.']} c="t-s" anchor="middle" gap={15} />
    </Svg>
  ),
  emulsion: () => (
    <Svg h={220} label="Cream is fat in water; churning flips it to butter, which is water in fat">
      <circle cx="104" cy="92" r="76" fill={water} stroke="var(--ev)" strokeWidth="2.500" />
      {dots(13, 104, 92, 58, 0.9).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="13" fill={fat} stroke="#d9b94a" strokeWidth="1.500" />)}
      <circle cx="376" cy="92" r="76" fill={fat} stroke="#d9b94a" strokeWidth="2.500" />
      {dots(9, 376, 92, 54, 2.2).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="10" fill={water} stroke="#7fb2d9" strokeWidth="1.500" />)}
      <Arrow x1={194} y1={92} x2={286} y2={92} /><text x="240" y="76" textAnchor="middle">churn</text>
      <g textAnchor="middle"><text className="t-b" x="104" y="192">Cream</text><text className="t-s" x="104" y="210">fat drops in water</text><text className="t-b" x="376" y="192">Butter</text><text className="t-s" x="376" y="210">water drops in fat</text><text className="t-s" x="240" y="118">buttermilk drains off</text></g>
    </Svg>
  ),
};

export default drawings;
