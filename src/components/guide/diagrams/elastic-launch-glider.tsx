import { Axes, Lines, Svg, curve } from '../kit';
import type { DiagramSet } from './index';

const good = '#2f7d4f', bad = '#c0392b';

const drawings: DiagramSet = {
  flightpath: () => (
    <Svg h={270} label="Height against time: a steep climb, a short transition at the top, then a long shallow glide">
      <Axes x={44} y={232} w={420} h={196} xl="Time" yl="Height" />
      <path className="l-m l-d" d="M44 44H464" /><text className="t-s t-m" x="462" y="38" textAnchor="end">ceiling</text>
      <rect x="96" y="54" width="50" height="178" className="f-soft" />
      <path className="l-ev" d="M44 232C62 150 78 84 104 68C122 58 134 66 148 76" />
      <path className="l-ev" d={curve(t => [148 + t * 296, 76 + t * 154 + Math.sin(t * 26) * 3])} />
      <text className="t-b" x="50" y="252" fill="currentColor">1</text><text className="t-b" x="116" y="252">2</text><text className="t-b" x="290" y="252">3</text>
      <Lines x={246} y={66} t={['1  Climb: steep, wing hidden from the air', '2  Transition: must arrive already turning', '3  Glide: most of your time is made here']} c="t-s" gap={19} />
    </Svg>
  ),
  parts: () => (
    <Svg h={300} label="A glider seen from above and from the front, with its parts named">
      <path className="l" d="M54 128H424" style={{ strokeWidth: 5 }} />
      <path d="M150 128L166 30L204 30L214 128L204 226L166 226Z" className="f-mid l" />
      <path d="M382 128L390 88L412 88L416 128L412 168L390 168Z" className="f-mid l" />
      <circle cx="54" cy="128" r="9" className="f-ev" />
      <circle cx="186" cy="128" r="6" fill="#fff" stroke="currentColor" strokeWidth="2" /><path d="M180 128H192M186 122V134" className="l" style={{ strokeWidth: 1.5 }} />
      <text className="t-s" x="34" y="108">blunt nose</text>
      <text className="t-s" x="34" y="158">launch hook</text><path className="l-m" d="M84 146L92 132" />
      <text className="t-s" x="222" y="50">wing, with raised tips</text>
      <text className="t-s" x="226" y="116">center of gravity</text><path className="l-m" d="M224 114L193 125" />
      <text className="t-s" x="262" y="148">fuselage</text>
      <text className="t-s" x="402" y="78" textAnchor="middle">stabilizer</text>
      <text className="t-s" x="436" y="124">fin</text><path className="l-m" d="M434 122L420 127" />
      <path className="l" d="M96 262L166 278H206L276 262" style={{ strokeWidth: 5 }} />
      <circle cx="186" cy="280" r="7" className="f-ev" />
      <path className="l-m l-d" d="M206 280H282" />
      <text className="t-s" x="292" y="272">seen from the front: the angle</text><text className="t-s" x="292" y="289">of the tips is the dihedral</text>
    </Svg>
  ),
  pitch: () => (
    <Svg h={262} label="Three hand glides: a dive, a smooth glide, and a stall that bobs up and drops">
      {[
        { y: 22, d: curve(t => [20 + t * 150, 34 + t * t * 44]), c: bad, t: 'Dives', s: 'Nose too heavy. Take weight off the nose.' },
        { y: 104, d: curve(t => [20 + t * 200, 116 + t * 34]), c: good, t: 'Steady and slow', s: 'Good trim. Now set the turn.' },
        { y: 186, d: 'M20 206C52 178 70 176 82 192C92 210 98 222 108 220C132 206 146 196 160 208C170 220 176 234 190 238', c: bad, t: 'Bobs up, then drops', s: 'Stalling. Add a little nose weight.' },
      ].map(r => (
        <g key={r.t}>
          <path d={r.d} fill="none" stroke={r.c} strokeWidth="3.500" strokeLinecap="round" />
          <path className="l-m" d={`M16 ${r.y + 62}H230`} />
          <text className="t-b" x="248" y={r.y + 26}>{r.t}</text>
          <Lines x={248} y={r.y + 45} t={r.s.length > 34 ? [r.s.slice(0, r.s.indexOf('.') + 1), r.s.slice(r.s.indexOf('.') + 2)] : [r.s]} c="t-s t-m" />
        </g>
      ))}
    </Svg>
  ),
};

export default drawings;
