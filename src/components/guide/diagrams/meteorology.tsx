import { Arrow, Lines, Svg, line } from '../kit';
import type { DiagramSet } from './index';

const cold = '#3f8fd0', warm = '#d0433c';
const types: [string, number[][]][] = [
  ['Snow', [[-14, 0], [-10, 60], [-6, 120], [-3, 180]]],
  ['Sleet', [[-14, 0], [6, 50], [6, 80], [-8, 120], [-6, 180]]],
  ['Freezing rain', [[-14, 0], [6, 60], [9, 110], [4, 150], [-3, 180]]],
  ['Rain', [[-14, 0], [2, 60], [8, 120], [14, 180]]],
];
const hodo = [[176, 200], [160, 150], [186, 104], [244, 84], [320, 96], [396, 118]];

const drawings: DiagramSet = {
  fronts: () => (
    <Svg h={330} label="Cross-section of a cold front with a steep slope and a warm front with a gentle slope">
      <text className="t-b" x="16" y="20">Cold front</text>
      <path d="M16 146V76C110 80 180 96 214 146Z" fill={cold} opacity="0.55" /><path d="M214 146C190 96 180 60 184 34C210 20 262 20 268 40C276 74 262 104 250 116H222Z" className="f-gray" stroke="currentColor" strokeWidth="1.5" />
      {[226, 240, 254].map(x => <path key={x} d={`M${x} 118L${x - 5} 142`} stroke={cold} strokeWidth="3" />)}<Arrow x1={60} y1={118} x2={130} y2={118} /><Arrow x1={330} y1={128} x2={270} y2={110} c={warm} />
      <text x="40" y="106">Cold air</text><Lines x={342} y={122} t={['Warm air is', 'lifted fast']} /><path className="l" d="M16 147H464" />
      <text className="t-b" x="16" y="184">Warm front</text>
      <path d="M464 306V236C380 246 260 280 180 306Z" fill={cold} opacity="0.55" /><path d="M200 288C230 250 330 216 440 204C452 214 446 228 430 234C340 246 260 270 214 294Z" className="f-gray" stroke="currentColor" strokeWidth="1.500" />
      {[280, 310, 340, 370, 400].map((x, i) => <path key={x} d={`M${x} ${270 - i * 6}L${x - 5} 302`} stroke={cold} strokeWidth="2" strokeDasharray="6 5" />)}
      <Arrow x1={60} y1={288} x2={176} y2={284} c={warm} /><Arrow x1={210} y1={262} x2={290} y2={218} c={warm} /><text x="24" y="270">Warm air slides up</text><text x="404" y="292">Cold air</text>
      <path className="l" d="M16 307H464" /><text className="t-s" x="16" y="324">Wide area of steady rain or snow ahead of the front</text>
    </Svg>
  ),
  supercell: () => (
    <Svg h={330} label="Plan view of a supercell with hook echo, forward and rear flank downdrafts, updraft and tornado">
      <path d="M130 250C120 210 150 176 190 160C230 110 330 70 420 96C450 120 420 180 350 200C290 216 240 214 214 224C206 236 214 252 200 262C176 272 140 272 130 250Z" fill="#8fc474" />
      <path d="M150 246C146 216 170 194 204 180C250 140 330 104 388 120C400 140 372 170 324 180C270 192 226 198 200 212C192 230 196 244 186 250C174 256 156 256 150 246Z" fill="#f0c93a" />
      <path d="M210 188C250 156 310 132 350 138C352 154 320 164 290 168C256 174 230 184 210 188Z" fill="#d0433c" />
      <circle cx="238" cy="252" r="30" fill="none" stroke="#8a4fc0" strokeWidth="3" strokeDasharray="7 5" /><path d="M204 250L216 262L192 262Z" className="f-ink" />
      <path className="l" d="M130 254C160 290 230 300 300 290" /><g fill="currentColor"><path d="M158 276L170 282L160 288Z" /><path d="M206 290L220 292L211 300Z" /><path d="M256 294L270 293L264 302Z" /></g>
      <Arrow x1={330} y1={316} x2={262} y2={266} c={warm} /><Arrow x1={418} y1={256} x2={462} y2={236} />
      <Lines x={300} y={52} t={['Forward flank downdraft:', 'rain and hail']} /><path className="l-m" d="M340 74L330 118" />
      <Lines x={16} y={200} t={['Rear flank', 'downdraft']} /><path className="l-m" d="M88 208L136 236" />
      <text x="340" y="322">Warm, moist inflow</text><text x="284" y="246">Updraft</text><text x="16" y="300">Tornado</text><path className="l-m" d="M74 294L194 260" />
      <Lines x={64} y={130} t={['Hook', 'echo']} anchor="middle" /><path className="l-m" d="M86 138L144 220" /><text className="t-s" x="380" y="282">storm motion</text>
    </Svg>
  ),
  hodograph: () => (
    <Svg h={290} label="Hodograph curving clockwise with height">
      {[50, 100, 150].map(r => <circle key={r} cx="240" cy="180" r={r} fill="none" stroke="var(--text-tertiary)" strokeWidth="1" strokeDasharray="4 4" />)}
      <path className="l-m" d="M70 180H440M240 20V280" />
      <path d={line(hodo)} stroke="var(--ev)" strokeWidth="4" fill="none" strokeLinejoin="round" />
      <Arrow x1={240} y1={180} x2={176} y2={200} /><Arrow x1={240} y1={180} x2={186} y2={104} /><Arrow x1={240} y1={180} x2={396} y2={118} />
      {hodo.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="6" className="f-ev" /><text x={x + [-14, -14, -14, 0, 0, 12][i]} y={y + [22, 5, -2, -12, -12, -10][i]} textAnchor={i < 3 ? 'end' : 'middle'} className="t-s">{['ground', '0.5 km', '1 km', '3 km', '5 km', '6 km'][i]}</text></g>)}
      <text className="t-s" x="250" y="32">N</text><text className="t-s" x="444" y="184">E</text><text className="t-s" x="16" y="282">rings show wind speed</text>
    </Svg>
  ),
  hurricane: () => (
    <Svg h={250} label="Cross-section of a hurricane with eye, eyewall, rain bands and outflow">
      <rect x="16" y="206" width="448" height="34" fill={cold} /><text className="t-w" x="240" y="228" textAnchor="middle">Warm sea, 26.5 °C or more</text>
      <g className="f-gray" stroke="currentColor" strokeWidth="1.500"><path d="M204 200C200 140 190 90 150 60C110 48 60 50 24 60C60 72 110 76 140 100C160 126 164 170 164 200Z" /><path d="M276 200C280 140 290 90 330 60C370 48 420 50 456 60C420 72 370 76 340 100C320 126 316 170 316 200Z" /><path d="M96 200C94 170 98 140 108 124C122 140 126 170 124 200Z" /><path d="M384 200C386 170 382 140 372 124C358 140 354 170 356 200Z" /><path d="M46 200C44 180 48 160 56 148C68 160 70 180 68 200Z" /><path d="M434 200C436 180 432 160 424 148C412 160 410 180 412 200Z" /></g>
      <Arrow x1={184} y1={190} x2={176} y2={104} c={warm} /><Arrow x1={296} y1={190} x2={304} y2={104} c={warm} /><Arrow x1={240} y1={70} x2={240} y2={180} c={cold} />
      <Arrow x1={136} y1={42} x2={60} y2={42} /><Arrow x1={344} y1={42} x2={420} y2={42} />
      <text x="240" y="60" textAnchor="middle">Eye: calm, sinking</text><text x="240" y="24" textAnchor="middle">Eyewall: strongest wind and rain</text><path className="l-m" d="M146 30L172 88M334 30L308 88" />
      <text className="t-s" x="16" y="30">outflow</text><text className="t-s" x="16" y="136">rain bands</text>
    </Svg>
  ),
  preciptype: () => (
    <Svg h={280} label="Temperature profiles that make snow, sleet, freezing rain and rain">
      {types.map(([name, pts], k) => {
        const cx = 68 + k * 116, p = pts.map(([t, d]) => [cx + t * 2.6, 40 + d]);
        return (
          <g key={name}>
            <rect x={cx - 48} y="40" width="48" height="180" fill={cold} opacity="0.18" /><rect x={cx} y="40" width="48" height="180" fill={warm} opacity="0.18" />
            <path className="l-m l-d" d={`M${cx} 40V220`} /><path d={line(p)} stroke="var(--ev)" strokeWidth="4" fill="none" strokeLinejoin="round" />
            <path className="l" d={`M${cx - 50} 221H${cx + 50}`} /><text x={cx} y="242" textAnchor="middle">{name}</text>
          </g>
        );
      })}
      <text className="t-s" x="68" y="30" textAnchor="middle">0 °C</text><text className="t-s" x="16" y="268">Blue side is below freezing, red side is above. Air falls from top to ground.</text>
    </Svg>
  ),
};

export default drawings;
