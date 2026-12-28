import { Arrow, Lines, Svg } from '../kit';
import type { DiagramSet } from './index';

const good = '#2f7d4f', bad = '#c0392b';

const drawings: DiagramSet = {
  course: () => (
    <Svg h={236} label="The course from above: start, bottle, Target Point and Bottle Line, with the forward and reverse paths">
      <rect x="16" y="70" width="448" height="84" rx="4" className="f-gray" />
      <path className="l-m l-d" d="M16 112H464" />
      {[[44, 'Start'], [292, 'Target Point'], [392, 'Bottle Line']].map(([x, t]) => (
        <g key={t}><path className="l" d={`M${x} 70V154`} /><text className="t-s t-b" x={+x} y="172" textAnchor="middle">{t}</text></g>
      ))}
      <circle cx="140" cy="112" r="8" fill="#fff" stroke="currentColor" strokeWidth="2" /><text className="t-s" x="140" y="94" textAnchor="middle">bottle</text>
      <circle cx="412" cy="112" r="8" fill="#fff" stroke="currentColor" strokeWidth="2" /><text className="t-s" x="428" y="94" textAnchor="middle">left here</text>
      <Arrow x1={44} y1={46} x2={376} y2={46} c="l-ev" /><text className="t-s" x="210" y="36" textAnchor="middle">1  forward, pushing the bottle</text>
      <Arrow x1={376} y1={60} x2={296} y2={60} c={good} /><text className="t-s" x="386" y="64" fill={good}>2  reverse</text>
      <path d="M292 100H330V124H292Z" className="f-ev" /><path className="l" d="M330 100L340 96M330 124L340 128" />
      <Lines x={44} y={198} t={['5 to 9 m from Start to Target Point, then 1 to 3 m more to the Bottle Line.', 'The rear of the car is what gets measured at the end.']} c="t-s t-m" gap={18} />
    </Svg>
  ),
  pusher: () => (
    <Svg h={226} label="Two pushers from above: an open V that releases the bottle, and hooked lips that drag it back">
      {[[110, true], [350, false]].map(([x, ok]) => {
        const cx = +x, c = ok ? good : bad;
        return (
          <g key={cx}>
            <rect x={cx - 34} y="150" width="68" height="34" className="f-gray l" />
            <path d={ok ? `M${cx - 56} 78L${cx - 30} 148H${cx + 30}L${cx + 56} 78` : `M${cx - 20} 74L${cx - 42} 82V148H${cx + 42}V82L${cx + 20} 74`} fill="none" stroke={c} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={cx} cy="118" r="27" fill="#fff" stroke="currentColor" strokeWidth="2" /><text className="t-s t-d" x={cx} y="122" textAnchor="middle">bottle</text>
            <Arrow x1={cx} y1={66} x2={cx} y2={36} c="l" />
            <text className="t-b" x={cx} y="26" textAnchor="middle" fill={c}>{ok ? 'Good' : 'Risky'}</text>
            <text className="t-s" x={cx} y="208" textAnchor="middle">{ok ? 'Opens toward the front' : 'Lips can pull the bottle back'}</text>
          </g>
        );
      })}
      <text className="t-s t-m" x="230" y="54" textAnchor="middle">forward</text>
    </Svg>
  ),
  aim: () => (
    <Svg h={190} label="A one degree aiming error grows to about 16 centimeters after 9 meters">
      <path d="M40 120L440 120L440 66Z" className="f-soft" />
      <path className="l-m l-d" d="M40 120H440" /><path className="l-ev" d="M40 120L440 66" />
      <rect x="16" y="108" width="34" height="24" rx="4" className="f-ev" />
      <Arrow x1={452} y1={118} x2={452} y2={68} c="l" size={7} both /><text className="t-b" x="444" y="56" textAnchor="end">16 cm off</text>
      <text className="t-s" x="118" y="106">1°</text>
      <Arrow x1={40} y1={146} x2={440} y2={146} c="l-m" size={7} both /><text className="t-s" x="240" y="164" textAnchor="middle">9 m</text>
      <text className="t-s t-m" x="240" y="184" textAnchor="middle">The angle is drawn much larger than real.</text>
    </Svg>
  ),
};

export default drawings;
