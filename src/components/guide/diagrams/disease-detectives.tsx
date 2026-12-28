import { Arrow, Axes, Lines, Svg } from '../kit';
import type { DiagramSet } from './index';

const links = [
  ['Agent', 'the germ'], ['Reservoir', 'where it lives'], ['Portal of exit', 'how it leaves'],
  ['Transmission', 'how it travels'], ['Portal of entry', 'how it gets in'], ['Susceptible host', 'who is at risk'],
];
const curves: [string, string, number[]][] = [
  ['Point source', 'one shared exposure', [1, 6, 10, 8, 5, 3, 2, 1]],
  ['Continuous', 'exposure goes on', [2, 5, 6, 7, 6, 7, 6, 7, 6, 5]],
  ['Propagated', 'person to person', [1, 0, 0, 3, 1, 0, 2, 6, 3, 1, 5, 10, 6, 2]],
];

const drawings: DiagramSet = {
  chain: () => (
    <Svg h={330} label="Six links of the chain of infection arranged in a circle">
      {links.map(([t, s], i) => {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 2, x = 240 + Math.cos(a) * 158, y = 165 + Math.sin(a) * 122;
        const b = a + 0.36, e = a + 0.69;
        return (
          <g key={t}>
            <Arrow x1={240 + Math.cos(b) * 158} y1={165 + Math.sin(b) * 122} x2={240 + Math.cos(e) * 158} y2={165 + Math.sin(e) * 122} />
            <rect x={x - 62} y={y - 24} width="124" height="48" rx="14" className={i === 3 ? 'f-ev' : 'f-soft'} />
            <text x={x} y={y - 3} textAnchor="middle" className={i === 3 ? 't-w t-b' : 't-b'}>{t}</text>
            <text x={x} y={y + 14} textAnchor="middle" className={i === 3 ? 't-w t-s' : 't-s'}>{s}</text>
          </g>
        );
      })}
      <Lines x={240} y={158} t={['Handwashing breaks', 'the transmission link']} c="t-s" anchor="middle" />
    </Svg>
  ),
  epicurves: () => (
    <Svg h={400} label="Epidemic curves for point source, continuous and propagated outbreaks">
      {curves.map(([name, note, n], k) => {
        const y = 112 + k * 130, w = 260 / n.length;
        return (
          <g key={name}>
            <text className="t-b" x="16" y={y - 50}>{name}</text><text className="t-s" x="16" y={y - 32}>{note}</text>
            <Axes x={170} y={y} w={290} h={88} xl="onset time" yl="cases" />
            {n.map((v, i) => v > 0 && <rect key={i} x={176 + i * w} y={y - v * 7.6} width={w} height={v * 7.6} className="f-ev" stroke="var(--bg-white)" strokeWidth="1" />)}
          </g>
        );
      })}
    </Svg>
  ),
  twobytwo: () => (
    <Svg h={250} label="Two by two table with cells a, b, c and d and the relative risk and odds ratio formulas">
      <g textAnchor="middle"><text className="t-b" x="170" y="34">Sick</text><text className="t-b" x="260" y="34">Well</text><text className="t-b" x="356" y="34">Total</text></g>
      <text className="t-b" x="16" y="78">Exposed</text><text className="t-b" x="16" y="142">Not exposed</text>
      {[['a', 125, 44], ['b', 215, 44], ['c', 125, 108], ['d', 215, 108]].map(([t, x, y]) => <g key={t}><rect x={+x} y={+y} width="90" height="64" className={t === 'a' || t === 'd' ? 'f-mid' : 'f-soft'} stroke="var(--ev)" strokeWidth="2" /><text x={+x + 45} y={+y + 38} textAnchor="middle" style={{ fontSize: 22 }}>{t}</text></g>)}
      <text x="356" y="80" textAnchor="middle">a + b</text><text x="356" y="144" textAnchor="middle">c + d</text>
      <text x="16" y="206">Cohort: RR = a/(a + b) divided by c/(c + d)</text>
      <text x="16" y="232">Case-control: OR = ad divided by bc (multiply the diagonals)</text>
    </Svg>
  ),
};

export default drawings;
