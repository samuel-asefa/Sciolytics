import { Lines, Svg, curve } from '../kit';
import type { DiagramSet } from './index';

const powders = ['Baking soda', 'Cornstarch', 'Salt', 'Chalk'];
const brown = '#c98a3c', navy = '#26264d', clear = '#d6ebf5', milk = '#eef0f2';

const drawings: DiagramSet = {
  plate: () => (
    <Svg h={290} label="Well plate showing baking soda, cornstarch, salt and chalk with water, vinegar and iodine">
      <rect x="112" y="40" width="356" height="212" rx="14" className="f-gray" />
      {powders.map((p, c) => <text key={p} x={156 + c * 89} y="28" textAnchor="middle" className="t-s">{p}</text>)}
      {['Water', 'Vinegar', 'Iodine'].map((t, r) => <text key={t} x="100" y={82 + r * 68} textAnchor="end">{t}</text>)}
      {[[clear, milk, clear, milk], [clear, milk, clear, clear], [brown, navy, brown, brown]].map((row, r) => row.map((c, k) => (
        <g key={`${r}${k}`}><circle cx={156 + k * 89} cy={77 + r * 68} r="26" fill={c} stroke="currentColor" strokeWidth="1.500" />
          {r === 1 && (k === 0 || k === 3) && [[-10, 4], [0, -8], [9, 5], [-3, 12], [12, -8], [-13, -8]].map(([x, y]) => <circle key={`${x}`} cx={156 + k * 89 + x} cy={145 + y} r="4.500" fill="#fff" stroke="#6b8fa5" strokeWidth="1.500" />)}
          {r === 0 && k === 3 && <ellipse cx={156 + k * 89} cy="92" rx="15" ry="6" fill="#fff" stroke="#9aa5ad" />}</g>
      )))}
      <text className="t-s" x="112" y="276">Bubbles: carbonate. Navy: starch. White lump: undissolved.</text>
    </Svg>
  ),
  chroma: () => (
    <Svg h={230} label="Chromatograms of a ransom note and three suspects' pens; pen B matches">
      {[['Note', [['#3f6fd0', 60], ['#d0433c', 104]]], ['Pen A', [['#3f6fd0', 60], ['#e0b93a', 84]]], ['Pen B', [['#3f6fd0', 60], ['#d0433c', 104]]], ['Pen C', [['#d0433c', 104]]]].map(([name, dots], i) => (
        <g key={String(name)}><rect x={32 + i * 84} y="24" width="62" height="164" className={i === 0 || i === 2 ? 'f-soft' : 'f-gray'} stroke="currentColor" strokeWidth="1.500" /><path className="l l-d" d={`M${32 + i * 84} 162H${94 + i * 84}`} /><path className="l-m" d={`M${32 + i * 84} 40H${94 + i * 84}`} />
          {(dots as [string, number][]).map(([c, y]) => <ellipse key={c} cx={63 + i * 84} cy={y} rx="12" ry="9" fill={c} />)}<circle cx={63 + i * 84} cy="162" r="4" className="f-ink" /><text x={63 + i * 84} y="212" textAnchor="middle" className={i === 0 || i === 2 ? 't-b' : ''}>{String(name)}</text></g>
      ))}
      <text className="t-s" x="366" y="44">water stopped</text><text className="t-s" x="366" y="166">pencil line</text><Lines x={366} y={92} t={['Pen B has the', 'same dyes at the', 'same heights.']} c="t-s" />
    </Svg>
  ),
  prints: () => (
    <Svg h={200} label="Arch, loop and whorl fingerprint patterns with deltas">
      {[80, 240, 400].map(x => <ellipse key={x} cx={x} cy="86" rx="56" ry="74" className="f-soft" stroke="var(--ev)" strokeWidth="2" />)}
      <g className="l" style={{ strokeWidth: 3 }}>{[0, 1, 2, 3, 4, 5].map(k => <path key={k} d={`M${36 + (k > 3 ? k * 3 : 0)} ${130 - k * 14}C60 ${130 - k * 14} 66 ${106 - k * 14} 80 ${106 - k * 13}S100 ${130 - k * 14} ${124 - (k > 3 ? k * 3 : 0)} ${130 - k * 14}`} />)}
        {[0, 1, 2, 3].map(k => <path key={k} d={`M${200 + k * 10} 150C${214 + k * 10} 110 ${210 + k * 10} ${46 + k * 15} 246 ${46 + k * 15}C${288 - k * 10} ${46 + k * 15} ${288 - k * 10} 96 ${266 - k * 9} 150`} />)}
        <path d={curve(t => [400 + Math.cos(t * 19) * t * 30, 80 + Math.sin(t * 19) * t * 38], 90)} /></g>
      <g stroke="#d0433c" strokeWidth="4" fill="none" strokeLinecap="round"><path d="M291 123L280 110L289 97M280 110L271 122" /><path d="M354 126L368 114L363 98M368 114L382 128M446 126L432 114L437 98M432 114L418 128" /></g>
      <g textAnchor="middle"><text className="t-b" x="80" y="182">Arch</text><text className="t-b" x="240" y="182">Loop</text><text className="t-b" x="400" y="182">Whorl</text><text className="t-s" x="80" y="197">no delta</text><text className="t-s" x="240" y="197">one delta (red)</text><text className="t-s" x="400" y="197">two deltas (red)</text></g>
    </Svg>
  ),
};

export default drawings;
