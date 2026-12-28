import { Arrow, Axes, Lines, Svg, curve } from '../kit';
import type { DiagramSet } from './index';

/** Zigzag resistor centred on (0, 0), 50 units long. */
const Res = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => <path className="l" transform={`translate(${x} ${y}) rotate(${r})`} d="M-25 0H-18L-15 -7L-9 7L-3 -7L3 7L9 -7L15 7L18 0H25" />;
const Bat = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => <path className="l" transform={`translate(${x} ${y}) rotate(${r})`} d="M-25 0H-5M-5 -8V8M5 -16V16M5 0H25" />;
const Meter = ({ x, y, t }: { x: number; y: number; t: string }) => <g><circle cx={x} cy={y} r="17" className="f-soft" stroke="var(--ev)" strokeWidth="2.5" /><text x={x} y={y + 5} textAnchor="middle" className="t-b">{t}</text></g>;
const cells: [string, number, number][] = [['Battery', 0, 0], ['Resistor', 1, 0], ['Lamp', 2, 0], ['Switch', 3, 0], ['Capacitor', 0, 1], ['Diode', 1, 1], ['LED', 2, 1], ['Ground', 3, 1]];

const drawings: DiagramSet = {
  symbols: () => (
    <Svg h={200} label="Circuit symbols for battery, resistor, lamp, switch, capacitor, diode, LED and ground">
      {cells.map(([t, c, r]) => <text key={t} x={62 + c * 119} y={84 + r * 100} textAnchor="middle">{t}</text>)}
      <Bat x={62} y={40} /><Res x={181} y={40} />
      <path className="l" d="M272 40H284M316 40H328M289 29L311 51M311 29L289 51" /><circle cx="300" cy="40" r="16" className="l" />
      <path className="l" d="M392 40H404M432 40H446M406 38L430 24" /><circle cx="405" cy="40" r="3" className="f-ink" /><circle cx="431" cy="40" r="3" className="f-ink" />
      <path className="l" d="M36 140H56M56 124V156M68 124V156M68 140H88" /><path className="l" d="M156 140H172M172 128V152L192 140ZM192 128V152M192 140H208" /><path className="l" d="M274 142H290M290 130V154L310 142ZM310 130V154M310 142H326" />
      <Arrow x1={300} y1={126} x2={310} y2={114} size={6} /><Arrow x1={310} y1={128} x2={320} y2={116} size={6} />
      <path className="l" d="M419 122V140M403 140H435M409 148H429M415 156H423" />
    </Svg>
  ),
  combo: () => (
    <Svg h={230} label="Twelve volt battery with four ohm resistor in series and six and twelve ohm resistors in parallel">
      <path className="l" d="M60 90V40H115M165 40H400V85M400 135V196H60V140M280 40V85M280 135V196" />
      <Bat x={60} y={115} r={-90} /><Res x={140} y={40} /><Res x={280} y={110} r={90} /><Res x={400} y={110} r={90} />
      <circle cx="280" cy="40" r="4" className="f-ink" /><circle cx="280" cy="196" r="4" className="f-ink" />
      <text x="86" y="120">12 V</text><text x="140" y="24" textAnchor="middle">4 Ω</text><text x="296" y="115">6 Ω</text><text x="416" y="115">12 Ω</text>
      <Arrow x1={190} y1={56} x2={244} y2={56} c="#d0433c" /><text x="217" y="76" textAnchor="middle">1.5 A</text><Arrow x1={264} y1={66} x2={264} y2={92} c="#d0433c" /><text x="256" y="112" textAnchor="end">1.0 A</text><Arrow x1={384} y1={66} x2={384} y2={92} c="#d0433c" /><text x="376" y="112" textAnchor="end">0.5 A</text>
      <text x="140" y="62" textAnchor="middle" className="t-s t-m">6 V</text><text x="340" y="160" textAnchor="middle" className="t-s t-m">6 V across each</text>
    </Svg>
  ),
  rc: () => (
    <Svg h={240} label="Capacitor voltage rising to 63, 86, 95 and 98 percent after one, two, three and four time constants">
      <Axes x={50} y={210} w={410} h={176} xl="time" yl="voltage" />
      <path className="l-m l-d" d="M50 54H450" /><text className="t-s" x="446" y="48" textAnchor="end">battery voltage</text>
      <path d={curve(t => [50 + t * 390, 210 - 156 * (1 - Math.exp(-t * 5))])} stroke="var(--ev)" strokeWidth="3.500" fill="none" />
      {[1, 2, 3, 4].map(n => { const x = 50 + n * 78, y = 210 - 156 * (1 - Math.exp(-n)); return <g key={n}><path className="l-m l-d" d={`M${x} 210V${y}`} /><circle cx={x} cy={y} r="5" className="f-ev" /><text x={x + 6} y={y + 22} className="t-s">{[63, 86, 95, 98][n - 1]}%</text><text x={x} y="228" textAnchor="middle" className="t-s">{n}τ</text></g>; })}
    </Svg>
  ),
  righthand: () => (
    <Svg h={230} label="Circular magnetic field around a wire carrying current upward">
      {[34, 70, 110].map(r => <ellipse key={r} cx="150" cy="120" rx={r} ry={r * 0.32} className="l-ev" />)}
      <path d="M150 214V24" stroke="#c98a3c" strokeWidth="9" /><Arrow x1={150} y1={90} x2={150} y2={30} c="#d0433c" />
      <g className="f-ev"><path d="M150 135L166 142L150 149Z" /><path d="M150 148L166 155L150 162Z" /></g>
      <text x="166" y="36" fill="#d0433c">current, I</text><text x="268" y="116">magnetic field, B</text><Lines x={286} y={166} t={['Thumb: current up.', 'Fingers: field comes toward', 'you on the left, away on', 'the right.']} c="t-s" />
    </Svg>
  ),
  meters: () => (
    <Svg h={230} label="Ammeter in series and voltmeter in parallel with a resistor">
      <path className="l" d="M70 90V46H183M217 46H360V85M360 135V190H70V140M360 66H436V93M436 127V160H360" />
      <Bat x={70} y={115} r={-90} /><Meter x={200} y={46} t="A" /><Res x={360} y={110} r={90} /><Meter x={436} y={110} t="V" /><circle cx="360" cy="66" r="4" className="f-ink" /><circle cx="360" cy="160" r="4" className="f-ink" />
      <Lines x={200} y={80} t={['Ammeter: in the path,', 'very low resistance']} c="t-s" anchor="middle" /><Lines x={334} y={134} t={['Voltmeter: across', 'the part, very', 'high resistance']} c="t-s" anchor="end" />
    </Svg>
  ),
};

export default drawings;
