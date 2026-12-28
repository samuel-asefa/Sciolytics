import { Arrow, Lines, Svg } from '../kit';
import type { DiagramSet } from './index';

const drawings: DiagramSet = {
  views: () => (
    <Svg h={330} label="Top, front and right side views of an L-shaped bracket in third-angle projection">
      <rect x="40" y="34" width="150" height="100" className="f-soft l" /><path className="l" d="M40 59H190" />
      <rect x="40" y="172" width="150" height="125" className="f-soft l" /><path className="l" d="M40 272H190" />
      <path className="f-soft l" d="M250 297H350V172H325V272H250Z" />
      <path className="l-m l-d" d="M40 134V172M190 134V172M190 172H325M190 272H250M190 297H250" />
      <text className="t-b" x="115" y="24" textAnchor="middle">Top</text><text className="t-b" x="115" y="318" textAnchor="middle">Front</text><text className="t-b" x="300" y="318" textAnchor="middle">Right side</text>
      <text className="t-s" x="115" y="90" textAnchor="middle">seen from above,</text><text className="t-s" x="115" y="107" textAnchor="middle">back edge at the top</text>
      <text className="t-s" x="115" y="226" textAnchor="middle">60 wide, 50 high</text>
      <Lines x={214} y={50} t={['Views line up, so sizes carry across:', 'width is shared by Top and Front,', 'height by Front and Right side,', 'depth by Top and Right side.']} c="t-s" gap={19} />
      <Arrow x1={250} y1={158} x2={350} y2={158} c="l-m" size={6} both /><text className="t-s" x="300" y="150" textAnchor="middle">depth 40</text>
      <Arrow x1={368} y1={172} x2={368} y2={297} c="l-m" size={6} both /><text className="t-s" x="378" y="238">height 50</text>
    </Svg>
  ),
  extrude: () => (
    <Svg h={236} label="A flat L-shaped sketch becomes a bracket with Extrude, and half a profile becomes a knob with Revolve">
      <path className="f-mid l" d="M30 34H46V80H86V96H30Z" /><Arrow x1={104} y1={66} x2={164} y2={66} c="l-ev" /><text className="t-b" x="134" y="54" textAnchor="middle">Extrude</text>
      <path className="f-soft l" d="M196 44L216 34H232V34L212 44ZM196 44H212V90H252V106H196Z" /><path className="f-mid l" d="M212 44L262 18V54L252 60V90H212Z" opacity="0" />
      <path className="f-soft l" d="M196 44H212V90H252V106H196Z" /><path className="f-mid l" d="M196 44L246 18H262L212 44Z" /><path className="f-soft l" d="M212 44L262 18V64L212 90Z" /><path className="f-mid l" d="M212 90L262 64H302L252 90Z" /><path className="f-soft l" d="M252 90L302 64V80L252 106Z" />
      <text className="t-s" x="324" y="58">same outline all</text><text className="t-s" x="324" y="75">the way through</text>
      <path className="l-m l-d" d="M36 132V220" /><path className="f-mid l" d="M36 146H66V160H50V206H36Z" /><text className="t-s" x="74" y="196">half the shape</text>
      <Arrow x1={104} y1={162} x2={164} y2={162} c="l-ev" /><text className="t-b" x="134" y="150" textAnchor="middle">Revolve</text>
      <path className="f-soft l" d="M206 150V166C206 180 290 180 290 166V150" /><ellipse cx="248" cy="150" rx="42" ry="11" className="f-mid l" /><path className="f-soft l" d="M228 176V208C228 216 268 216 268 208V176" />
      <text className="t-s" x="324" y="170">round about</text><text className="t-s" x="324" y="187">one axis</text>
    </Svg>
  ),
  com: () => (
    <Svg h={262} label="Side view of the bracket: the center of mass lies in the open corner, between the centers of the two pieces">
      <path className="f-soft l" d="M70 40H108V192H70Z" /><path className="f-mid l" d="M70 192H222V230H70Z" />
      <circle cx="89" cy="116" r="5" className="f-ink" /><circle cx="146" cy="211" r="5" className="f-ink" />
      <path className="l-m l-d" d="M89 116L146 211" />
      <circle cx="117.500" cy="163.500" r="9" fill="#fff" stroke="#c0392b" strokeWidth="3" /><circle cx="117.500" cy="163.500" r="2.500" fill="#c0392b" />
      <text className="t-b" x="140" y="162" fill="#c0392b">center of mass</text><text className="t-s" x="140" y="180">y = 12.5, z = 17.5</text>
      <text className="t-s" x="120" y="80">upright: center at y = 5, z = 30</text><path className="l-m" d="M118 84L94 112" />
      <text className="t-s" x="240" y="216">base: center at y = 20, z = 5</text><path className="l-m" d="M236 212L152 211" />
      <Arrow x1={40} y1={230} x2={40} y2={186} c="l" size={7} /><text className="t-s" x="30" y="190" textAnchor="middle">z</text>
      <Arrow x1={40} y1={230} x2={62} y2={230} c="l" size={7} /><text className="t-s" x="52" y="250" textAnchor="middle">y</text>
      <text className="t-s t-m" x="250" y="252" textAnchor="middle">Equal volumes, same material: halfway between.</text>
    </Svg>
  ),
};

export default drawings;
