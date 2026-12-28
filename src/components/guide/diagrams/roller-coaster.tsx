import { Arrow, Axes, Lines, Svg, curve } from '../kit';
import type { DiagramSet } from './index';

const good = '#2f7d4f';

const drawings: DiagramSet = {
  window: () => (
    <Svg h={286} label="Time points near a 45 second target: points rise by 5 each second, stay at 225 for one second, then fall by 5 each second">
      <Axes x={60} y={204} w={400} h={170} xl="" yl="Time points" />
      <rect x="240" y="40" width="60" height="164" fill={good} opacity=".16" />
      <path className="l-ev" d="M60 156H120V128H180V100H240V72H300V100H360V128H420V156H450" />
      {[42, 43, 44, 45, 46, 47, 48].map((t, i) => <text key={t} className="t-s" x={60 + i * 60} y="222" textAnchor="middle">{t}</text>)}
      <text className="t-b" x="270" y="60" textAnchor="middle">225</text>
      <text className="t-s" x="52" y="160" textAnchor="end">210</text><text className="t-s" x="52" y="104" textAnchor="end">220</text>
      <Arrow x1={264} y1={184} x2={264} y2={80} c="l" size={8} /><text className="t-s" x="312" y="182">aim here: 45.4 s</text><path className="l-m" d="M308 178L270 168" />
      <text className="t-s" x="250" y="244" textAnchor="middle">Finish time (s)</text>
      <text className="t-s t-m" x="240" y="272" textAnchor="middle">Example with a Target Time of 45 s. The green second costs nothing.</text>
    </Svg>
  ),
  zigzag: () => (
    <Svg h={280} label="A tall frame with gently sloping tracks that zigzag from the start at the top to the finish at the bottom">
      <rect x="60" y="20" width="300" height="230" className="l" />
      {[0, 1, 2, 3, 4].map(i => {
        const y = 48 + i * 40, r = i % 2 === 0;
        return <g key={i}><path className="l-ev" d={r ? `M80 ${y}L326 ${y + 16}` : `M340 ${y}L94 ${y + 16}`} style={{ strokeWidth: 4 }} />{i < 4 && <path className="l-m" d={r ? `M326 ${y + 16}Q350 ${y + 20} 340 ${y + 40}` : `M94 ${y + 16}Q70 ${y + 20} 80 ${y + 40}`} />}</g>;
      })}
      <circle cx="98" cy="40" r="8" className="f-ink" /><circle cx="210" cy="88" r="8" className="f-ink" opacity=".35" />
      <text className="t-s" x="372" y="50">start</text><path className="l-m" d="M368 46L112 40" /><text className="t-s" x="372" y="228">finish</text>
      <Lines x={372} y={110} t={['a slope of', '2° to 4° is', 'usually', 'enough']} c="t-s" />
      <text className="t-s t-m" x="240" y="272" textAnchor="middle">A longer, gentler path gives more seconds for the same height.</text>
    </Svg>
  ),
  loop: () => (
    <Svg h={290} label="A loop with its height measured from the crossing point up to the highest inner point, and the release height above it">
      <path className="l-ev" d="M40 40C70 130 120 226 230 236C330 240 356 180 340 140C322 98 262 96 244 138C230 176 250 226 330 238C370 243 410 242 450 240" />
      <circle cx="46" cy="42" r="8" className="f-ink" />
      <circle cx="288" cy="232" r="4.500" fill="#c0392b" /><text className="t-s" x="288" y="258" textAnchor="middle" fill="#c0392b">crossing point</text>
      <path className="l-m l-d" d="M292 110H410M292 232H410" /><Arrow x1={396} y1={112} x2={396} y2={230} c="l" size={7} both /><Lines x={406} y={162} t={['loop', 'height']} c="t-s" />
      <path className="l-m l-d" d="M50 42H214M130 236H236" /><Arrow x1={200} y1={44} x2={200} y2={222} c="l" size={7} both /><Lines x={208} y={66} t={['release height: about 2.7 × the', 'radius, plus extra for friction']} c="t-s" />
      <text className="t-s t-m" x="240" y="282" textAnchor="middle">At the top, nothing may hold the ball up from below.</text>
    </Svg>
  ),
  elevator: () => (
    <Svg h={286} label="A wheel and axle elevator: a heavy counterweight on the small drum lifts the ball on the large wheel">
      <circle cx="220" cy="92" r="66" className="f-soft l" /><circle cx="220" cy="92" r="17" className="f-ev" /><circle cx="220" cy="92" r="4" fill="#fff" />
      <path className="l" d="M203 92V196" /><rect x="178" y="196" width="50" height="46" rx="5" className="f-mid l" /><text className="t-s" x="203" y="216" textAnchor="middle">70 g</text>
      <path className="l" d="M286 92V212" /><path className="l" d="M262 214H312" style={{ strokeWidth: 5 }} /><circle cx="286" cy="202" r="9" className="f-ink" />
      <Arrow x1={160} y1={200} x2={160} y2={236} c="l" /><text className="t-s" x="150" y="214" textAnchor="end">falls 3 cm</text>
      <Arrow x1={330} y1={226} x2={330} y2={116} c="l-ev" /><text className="t-s" x="342" y="166">ball rises 12 cm</text>
      <text className="t-s" x="66" y="60">big wheel</text><path className="l-m" d="M122 58L160 66" /><text className="t-s" x="66" y="104">small drum</text><path className="l-m" d="M134 100L202 94" />
      <path d={curve(t => [220 + 78 * Math.cos(-1.2 + t * 0.9), 92 + 78 * Math.sin(-1.2 + t * 0.9)])} className="l-m" />
      <text className="t-s t-m" x="240" y="274" textAnchor="middle">IMA = 3 ÷ 12 = 0.25. Four times the distance needs four times the force.</text>
    </Svg>
  ),
};

export default drawings;
