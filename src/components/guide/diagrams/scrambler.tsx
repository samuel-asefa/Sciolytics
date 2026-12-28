import { Arrow, Lines, Svg } from '../kit';
import type { DiagramSet } from './index';

const drawings: DiagramSet = {
  drive: () => (
    <Svg h={312} label="Side view of a scrambler: the falling mass pulls a string that turns a drum on the rear axle">
      <path className="l" d="M70 236H330" style={{ strokeWidth: 7 }} />
      <circle cx="104" cy="250" r="30" className="f-soft l" /><circle cx="296" cy="250" r="30" className="f-soft l" />
      <circle cx="104" cy="250" r="4" className="f-ink" /><circle cx="296" cy="250" r="11" className="f-ev" />
      <path className="l" d="M199 236V46M213 236V46" />
      <circle cx="206" cy="46" r="28" className="f-gray l" /><circle cx="206" cy="46" r="4" className="f-ink" />
      <rect x="156" y="96" width="38" height="54" rx="5" className="f-mid l" /><text className="t-s" x="175" y="127" textAnchor="middle">2 kg</text>
      <path className="l-ev" d="M177 96V46C178 8 234 8 235 46L286 246" style={{ strokeWidth: 2 }} />
      <Arrow x1={140} y1={100} x2={140} y2={154} c="l" />
      <rect x="156" y="218" width="38" height="15" rx="3" className="f-gray l" />
      <rect x="330" y="206" width="12" height="28" className="f-mid l" /><path className="l" d="M342 230H366" />
      <ellipse cx="364" cy="218" rx="22" ry="15" fill="#fff" stroke="currentColor" strokeWidth="2" />
      <path className="l-m" d="M20 281H460" />
      <text className="t-s" x="262" y="40">tower: the box is 100 cm high</text>
      <text className="t-s" x="278" y="118">string runs over a pulley</text><text className="t-s" x="278" y="135">and unwinds from the drum</text>
      <text className="t-s" x="340" y="266">drum on the axle</text><path className="l-m" d="M336 261L308 253" />
      <text className="t-s" x="88" y="212">cushion</text><path className="l-m" d="M136 210L154 222" />
      <text className="t-s" x="394" y="222">raw egg</text>
      <text className="t-s" x="348" y="196">backstop</text>
      <text className="t-s t-m" x="240" y="304" textAnchor="middle">The mass stays on board and never touches the floor.</text>
    </Svg>
  ),
  brake: () => (
    <Svg h={226} label="A wing nut travels along a threaded axle until it reaches a stop and locks the wheels">
      {[60, 380].map(x => <rect key={x} x={x} y="44" width="34" height="112" rx="8" className="f-soft l" />)}
      <path className="l" d="M94 100H380" style={{ strokeWidth: 9 }} />
      {Array.from({ length: 23 }, (_, i) => <path key={i} d={`M${120 + i * 10} 94L${125 + i * 10} 106`} stroke="var(--bg-white)" strokeWidth="1.500" />)}
      <path d="M150 74L166 90V110L150 126L142 110V90Z" className="f-ev" />
      <rect x="336" y="72" width="10" height="56" className="f-ink" />
      <Arrow x1={176} y1={62} x2={326} y2={62} c="l-ev" />
      <text className="t-s" x="250" y="52" textAnchor="middle">nut moves this way as the wheels turn</text>
      <text className="t-s" x="150" y="146" textAnchor="middle">wing nut</text><text className="t-s" x="341" y="146" textAnchor="middle">stop</text>
      <text className="t-s" x="77" y="176" textAnchor="middle">wheel</text><text className="t-s" x="397" y="176" textAnchor="middle">wheel</text>
      <Lines x={240} y={198} t={['A guide keeps the nut from spinning with the axle.', 'More turns between nut and stop means a longer run.']} c="t-s t-m" anchor="middle" />
    </Svg>
  ),
  cans: () => (
    <Svg h={250} label="Track from above: a curved path passes between two cans to the left of the center line at the halfway point">
      <rect x="20" y="24" width="440" height="176" rx="4" className="f-gray" />
      <path className="l-m l-d" d="M44 168H436" /><text className="t-s t-m" x="330" y="186">center line</text>
      <path className="l" d="M44 148V188" /><path className="l" d="M436 128V200" style={{ strokeWidth: 6 }} />
      <path className="l-m" d="M240 24V200" /><text className="t-s" x="248" y="192">Bonus Line</text>
      <path className="l-ev" d="M44 168Q240 -8 436 168" />
      <circle cx="240" cy="56" r="7" className="f-ink" /><circle cx="240" cy="104" r="7" className="f-ink" />
      <Arrow x1={256} y1={60} x2={256} y2={100} c="l-m" size={6} both /><text className="t-s" x="266" y="53">gap: smaller earns</text><text className="t-s" x="266" y="69">a bigger bonus</text>
      <Arrow x1={226} y1={50} x2={226} y2={166} c="l-m" size={6} both /><text className="t-s" x="216" y="136" textAnchor="end">1 m</text>
      <text className="t-s" x="44" y="142" textAnchor="middle">Start</text><text className="t-s" x="446" y="92" textAnchor="end">Target (wall)</text>
      <text className="t-s t-m" x="240" y="224" textAnchor="middle">The curved path is longer than the straight one, so the brake needs extra turns.</text>
    </Svg>
  ),
};

export default drawings;
