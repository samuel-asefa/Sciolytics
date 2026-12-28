import { Axes, Lines, Svg, curve } from '../kit';
import type { DiagramSet } from './index';

const drawings: DiagramSet = {
  plane: () => (
    <Svg h={240} label="Side view of an indoor rubber-powered airplane with its parts named">
      <path className="l" d="M62 128H282" style={{ strokeWidth: 6 }} />
      <path className="l" d="M282 128L428 112" style={{ strokeWidth: 3 }} />
      <ellipse cx="54" cy="128" rx="7" ry="62" className="f-mid l" />
      <path className="l-ev" d="M70 142C120 154 220 154 272 142C220 160 120 160 70 142" />
      <path className="l" d="M116 128L112 72M196 128L200 78" />
      <path className="l" d="M92 76C130 52 190 58 224 82" style={{ strokeWidth: 5 }} />
      <path className="l" d="M388 114C404 106 424 106 442 112" style={{ strokeWidth: 5 }} />
      <path d="M404 108L414 66L436 66L436 110Z" className="f-soft l" />
      <text className="t-s" x="54" y="206" textAnchor="middle">propeller</text>
      <text className="t-s" x="156" y="46" textAnchor="middle">wing: thin, curved, film on one side</text>
      <text className="t-s" x="216" y="110">wing posts</text>
      <text className="t-s" x="170" y="180" textAnchor="middle">rubber motor, twisted</text>
      <text className="t-s" x="292" y="150">motor stick (stiff)</text><path className="l-m" d="M290 146L268 131" />
      <text className="t-s" x="336" y="104" textAnchor="middle">tail boom</text>
      <text className="t-s" x="425" y="54" textAnchor="middle">fin</text>
      <text className="t-s" x="430" y="136" textAnchor="middle">stabilizer</text>
      <text className="t-s t-m" x="240" y="232" textAnchor="middle">Raising the front post tips the wing up. Move it 1 mm at a time.</text>
    </Svg>
  ),
  torque: () => (
    <Svg h={262} label="Torque of a rubber motor as it unwinds: a high burst, a long plateau and a quick fall">
      <Axes x={50} y={212} w={410} h={176} xl="Turns used so far" yl="Torque" />
      <rect x="92" y="42" width="286" height="170" className="f-soft" />
      <path className="l-ev" d="M50 42C62 78 72 100 92 112C150 136 260 146 340 156C390 164 420 184 442 212" />
      <text className="t-s" x="100" y="62">backed off: start here</text><path className="l-m" d="M98 66L93 106" />
      <text className="t-s" x="226" y="122" textAnchor="middle">long, steady cruise</text>
      <Lines x={394} y={138} t={['tired', 'end']} c="t-s" />
      <text className="t-s t-m" x="240" y="250" textAnchor="middle">Backing off turns skips the burst that hits the ceiling.</text>
    </Svg>
  ),
  profile: () => (
    <Svg h={250} label="Height against time for a good flight: slow climb, level cruise under the ceiling, long descent">
      <Axes x={50} y={206} w={410} h={170} xl="Time" yl="Height" />
      <path className="l-m l-d" d="M50 52H460" /><text className="t-s t-m" x="458" y="46" textAnchor="end">ceiling</text>
      <path className="l-ev" d={curve(t => [50 + t * 400, 206 - 138 * Math.min(1, Math.sin(Math.min(t / 0.36, 1) * Math.PI / 2)) * (t < 0.55 ? 1 : 1 - ((t - 0.55) / 0.45) ** 1.25)])} />
      <text className="t-s" x="108" y="168">climb</text><text className="t-s" x="232" y="88" textAnchor="middle">cruise</text><text className="t-s" x="392" y="110">let-down</text>
      <text className="t-s t-m" x="240" y="240" textAnchor="middle">Leave a gap under the ceiling. One bump can break the wing.</text>
    </Svg>
  ),
};

export default drawings;
