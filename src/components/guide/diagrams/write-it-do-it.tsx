import { Arrow, Lines, Svg } from '../kit';
import type { DiagramSet } from './index';

const n8 = [1, 2, 3, 4, 5, 6, 7, 8];

const drawings: DiagramSet = {
  grid: () => (
    <Svg h={270} label="A base plate seen from above with columns numbered from the left and rows from the front">
      {n8.map(c => [1, 2, 3, 4, 5].map(r => <rect key={`${c}-${r}`} x={44 + c * 36} y={222 - r * 36} width="34" height="34" rx="5" className={c >= 3 && c <= 6 && (r === 2 || r === 3) ? 'f-ink' : 'f-soft'} opacity={c >= 3 && c <= 6 && (r === 2 || r === 3) ? 0.45 : 1} />))}
      {n8.map(c => <text key={c} className="t-s t-b" x={61 + c * 36} y="240" textAnchor="middle">{c}</text>)}
      {[1, 2, 3, 4, 5].map(r => <text key={r} className="t-s t-b" x="68" y={243 - r * 36} textAnchor="middle">{r}</text>)}
      <text className="t-s" x="222" y="262" textAnchor="middle">FRONT: count across</text><Arrow x1={296} y1={258} x2={340} y2={258} c="l" size={7} />
      <text className="t-s" x="14" y="150">back</text><Arrow x1={30} y1={136} x2={30} y2={84} c="l" size={7} />
      <circle cx="97" cy="203" r="7" fill="#c0392b" /><Lines x={384} y={186} t={['start here:', '(1, 1) is the', 'front left']} c="t-s" /><path className="l-m" d="M380 190L106 202" />
    </Svg>
  ),
  clock: () => (
    <Svg h={270} label="A clock face seen from above: 12 points to the back, 3 to the right, 6 to the front and 9 to the left">
      <circle cx="170" cy="134" r="104" className="f-soft l" />
      {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(h => {
        const a = h * Math.PI / 6;
        return <text key={h} x={170 + Math.sin(a) * 86} y={139 - Math.cos(a) * 86} textAnchor="middle" className={h % 3 === 0 ? 't-b' : 't-s'}>{h}</text>;
      })}
      <path d="M136 153.600L227 101" stroke="var(--ev)" strokeWidth="12" strokeLinecap="round" />
      <circle cx="170" cy="134" r="4" className="f-ink" />
      <text className="t-s t-m" x="170" y="20" textAnchor="middle">back</text><text className="t-s t-m" x="170" y="258" textAnchor="middle">front, nearest you</text>
      <text className="t-s t-m" x="58" y="138" textAnchor="end">left</text><text className="t-s t-m" x="282" y="138">right</text>
      <Lines x={322} y={76} t={['This straw points', "to 2 o'clock. Its other", "end is at 8 o'clock."]} c="t-s" /><path className="l-m" d="M318 80L236 98" />
    </Svg>
  ),
  model: () => (
    <Svg h={300} label="The finished example from above: a red brick at the front, a blue stack at the back left and a yellow plate on top of it">
      <rect x="60" y="20" width="244" height="244" rx="6" fill="#4d9a63" />
      {n8.map(c => n8.map(r => <circle key={`${c}-${r}`} cx={45 + c * 30} cy={279 - r * 30} r="8" fill="#3f8354" />))}
      <rect x="121" y="205" width="118" height="58" rx="4" fill="#c0392b" /><text className="t-w t-b" x="180" y="239" textAnchor="middle">R1</text>
      <rect x="61" y="25" width="58" height="58" rx="4" fill="#2d5fb5" /><text className="t-w t-s" x="104" y="72" textAnchor="middle">B2</text>
      <rect x="61" y="25" width="28" height="118" rx="4" fill="#e6b422" /><text className="t-s t-d" x="75" y="122" textAnchor="middle">Y1</text>
      <text className="t-s" x="182" y="288" textAnchor="middle">FRONT</text>
      <Lines x={324} y={48} t={['B2 hides B1, which', 'is right under it.']} c="t-s" /><path className="l-m" d="M320 52L122 58" />
      <Lines x={324} y={112} t={['Y1 sits on B2 and', 'hangs over toward', 'the front.']} c="t-s" /><path className="l-m" d="M320 116L92 118" />
      <Lines x={324} y={222} t={['R1 covers 3 to 6', 'across, 1 to 2 back.']} c="t-s" /><path className="l-m" d="M320 226L242 232" />
    </Svg>
  ),
};

export default drawings;
