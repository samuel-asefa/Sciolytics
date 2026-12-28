import { Arrow, Axes, Svg } from '../kit';
import type { DiagramSet } from './index';

const red = '#c0392b';

const drawings: DiagramSet = {
  rocket: () => (
    <Svg h={360} label="A bottle rocket: blunt nose with the packed parachute, body tube, bottle and fins">
      <path d="M150 98C150 44 210 44 210 98Z" className="f-soft l" />
      <rect x="150" y="98" width="60" height="64" className="f-soft l" />
      <circle cx="180" cy="82" r="13" fill="#fff" stroke="currentColor" strokeWidth="2" />
      <path className="l-ev" d="M164 122L172 112L180 122L188 112L196 122M164 138L172 128L180 138L188 128L196 138" />
      <path d="M153 166H207V262C207 284 192 290 189 304H171C168 290 153 284 153 262Z" className="f-gray l" />
      <rect x="153" y="196" width="54" height="34" className="f-ev" /><text className="t-w t-s" x="180" y="218" textAnchor="middle">label</text>
      <path d="M153 226L112 268V286L155 268ZM207 226L248 268V286L205 268Z" className="f-mid l" />
      <circle cx="180" cy="152" r="5" fill={red} /><circle cx="180" cy="244" r="5" className="f-ink" />
      <path className="l-m l-d" d="M100 304H262M248 286H262" /><Arrow x1={258} y1={288} x2={258} y2={302} c="l-m" size={5} both />
      <text className="t-s" x="272" y="300">at least 5 cm</text>
      <text className="t-s" x="232" y="66">blunt nose, loose fit</text>
      <text className="t-s" x="232" y="88">ping pong ball</text><path className="l-m" d="M228 84L194 82" />
      <text className="t-s" x="232" y="128">parachute, folded like a fan</text><path className="l-m" d="M228 124L200 126" />
      <text className="t-s" x="232" y="186">1 L soda bottle or smaller, upside down</text><path className="l-m" d="M228 182L208 188" />
      <text className="t-s" x="262" y="256">fins: 3 or 4, all matching</text>
      <text className="t-s" x="140" y="156" textAnchor="end" fill={red}>center of mass</text><path className="l-m" d="M144 152L172 152" /><text className="t-s" x="140" y="228" textAnchor="end">center of pressure</text><path className="l-m" d="M140 232L172 243" />
      <text className="t-s t-m" x="240" y="342" textAnchor="middle">Stable: the center of mass sits above (ahead of) the center of pressure.</text>
    </Svg>
  ),
  chute: () => (
    <Svg h={290} label="A parachute falling at constant speed: drag upward balances weight downward">
      <path d="M96 120C100 34 260 34 264 120C240 108 220 108 208 120C194 108 166 108 152 120C140 108 120 108 96 120Z" className="f-soft l" />
      <circle cx="180" cy="55" r="5" fill="var(--bg-white)" stroke="currentColor" strokeWidth="1.500" />
      <path className="l" d="M96 120L180 222M152 120L180 222M208 120L180 222M264 120L180 222" style={{ strokeWidth: 1.5 }} />
      <circle cx="180" cy="232" r="12" fill="#fff" stroke="currentColor" strokeWidth="2" />
      <Arrow x1={180} y1={44} x2={180} y2={10} c="l-ev" /><text className="t-b" x="192" y="24">drag</text>
      <Arrow x1={180} y1={246} x2={180} y2={282} c={red} /><text className="t-b" x="192" y="278">weight</text>
      <text className="t-s" x="290" y="60">small vent stops swinging</text><path className="l-m" d="M286 56L188 55" />
      <Arrow x1={96} y1={138} x2={264} y2={138} c="l-m" size={6} both /><text className="t-s" x="290" y="142">open width D</text>
      <text className="t-s" x="290" y="176">lines: all equal, and</text><text className="t-s" x="290" y="193">at least as long as D</text><path className="l-m" d="M286 174L222 172" />
      <text className="t-s" x="290" y="236">ball, held with tape only</text><path className="l-m" d="M286 232L196 232" />
    </Svg>
  ),
  pressure: () => (
    <Svg h={262} label="Example graph of peak height against launch pressure with a safe gap under the ceiling">
      <Axes x={54} y={212} w={400} h={180} xl="Launch pressure (psi)" yl="Peak height" />
      <path d="M54 60H454" stroke={red} strokeWidth="2.500" strokeDasharray="7 5" /><text className="t-s" x="452" y="52" textAnchor="end" fill={red}>ceiling</text>
      <rect x="54" y="60" width="400" height="30" fill={red} opacity=".1" /><text className="t-s" x="62" y="80">safe gap</text>
      <path className="l-ev" d="M90 192C160 150 240 108 330 78C352 71 372 65 392 61" />
      {[[110, 184], [112, 176], [170, 148], [174, 140], [232, 118], [236, 108], [290, 96], [294, 86]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.500" className="f-ink" />)}
      <path className="l-m l-d" d="M296 90V212" /><Arrow x1={296} y1={196} x2={296} y2={210} c="l" size={7} />
      <text className="t-s" x="304" y="186">highest pressure to use</text>
      <text className="t-s t-m" x="240" y="250" textAnchor="middle">Use your own launches. Every rocket gives different numbers.</text>
    </Svg>
  ),
};

export default drawings;
