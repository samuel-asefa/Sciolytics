import { Arrow, Axes, Lines, Svg, curve, line } from '../kit';
import type { DiagramSet } from './index';

const water = '#3f8fd0';
const bump = (t: number, c: number, w: number) => Math.exp(-(((t - c) / w) ** 2));

const drawings: DiagramSet = {
  cycle: () => (
    <Svg h={330} label="The water cycle: evaporation, condensation, precipitation, runoff, infiltration and groundwater flow">
      <path d="M16 200L90 120L150 170L210 130L300 220L464 226V310H16Z" fill="#a98b62" /><path d="M300 222H464V268C400 268 340 256 300 222Z" fill={water} />
      <path d="M16 262C120 250 220 250 320 246L340 262C380 268 420 268 464 268V310H16Z" fill="#7fb2d9" opacity="0.75" />
      <path d="M110 84C98 64 124 44 144 54C154 34 190 38 194 58C216 54 226 82 206 90H122Z" className="f-gray" stroke="currentColor" strokeWidth="1.5" />
      {[126, 150, 174, 198].map(x => <path key={x} d={`M${x} 98L${x - 8} 122`} stroke={water} strokeWidth="3" strokeLinecap="round" />)}
      <Arrow x1={420} y1={210} x2={420} y2={110} c={water} /><Arrow x1={390} y1={66} x2={240} y2={66} /><Arrow x1={226} y1={158} x2={286} y2={212} c={water} /><Arrow x1={90} y1={150} x2={90} y2={246} c={water} /><Arrow x1={190} y1={284} x2={320} y2={278} c="#1c4a7c" />
      <path d="M262 206C262 190 250 186 262 172C274 186 262 190 262 206Z" fill="#3a8f4d" /><Arrow x1={262} y1={164} x2={262} y2={110} c="#3a8f4d" />
      <text x="410" y="142" textAnchor="end">Evaporation</text><text x="318" y="54" textAnchor="middle">Clouds move</text><text x="60" y="40">Condensation</text>
      <text x="16" y="112">Rain, snow</text><text className="t-d" x="100" y="216">Soaks in</text><text className="t-d" x="196" y="196">Runoff</text><text x="272" y="118" className="t-s">from plants</text><text className="t-d" x="30" y="300">Groundwater flow</text><text className="t-w" x="396" y="250">Sea</text>
    </Svg>
  ),
  patterns: () => (
    <Svg h={300} label="Six drainage patterns">
      <g stroke={water} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M80 118V84C80 66 60 60 50 40M80 84C80 66 100 60 112 42M66 62L74 36M97 60L90 36M80 100L48 84M80 104L114 88" />
        <path d="M196 30H284M196 62H284M196 94H284M240 24V118" /><path d="M210 30V20M262 62V48M214 94V84M268 94V82" />
        <path d="M356 28H390V60H424V92H400V118M424 60H446M356 92H400M390 28V20" />
        {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <path key={i} d={`M${80 + Math.cos(a) * 14} ${216 + Math.sin(a) * 12}L${80 + Math.cos(a) * 52} ${216 + Math.sin(a) * 44}`} />; })}
        <path d="M200 178L230 262M222 176L250 262M246 176L270 262M270 178L288 250" />
        <path d="M352 180C372 176 366 198 384 200C396 202 392 186 410 188M400 230C420 226 424 206 444 214M360 250C370 232 390 244 396 256" />
      </g>
      <ellipse cx="384" cy="222" rx="12" ry="8" fill={water} /><ellipse cx="426" cy="182" rx="14" ry="8" fill={water} /><circle cx="80" cy="216" r="6" className="f-ink" />
      <g textAnchor="middle"><text x="80" y="142">Dendritic</text><text x="240" y="142">Trellis</text><text x="400" y="142">Rectangular</text><text x="80" y="286">Radial</text><text x="240" y="286">Parallel</text><text x="400" y="286">Deranged</text></g>
    </Svg>
  ),
  meander: () => (
    <Svg h={270} label="Meander with cut bank, point bar and an oxbow lake">
      <path d="M10 130C70 130 80 60 150 60C230 60 210 200 290 200C370 200 350 90 470 90" stroke={water} strokeWidth="30" fill="none" />
      <path d="M112 92C130 78 168 78 184 96C176 116 130 116 112 92Z" fill="#e3c98a" /><path d="M256 168C272 184 310 184 326 164C312 148 270 148 256 168Z" fill="#e3c98a" />
      <path d="M344 238C360 262 404 262 416 236" stroke={water} strokeWidth="14" fill="none" strokeLinecap="round" /><text x="380" y="224" textAnchor="middle">Oxbow lake</text>
      <path d="M104 44C130 34 176 34 200 48M248 216C270 226 312 226 334 214" stroke="#c0392b" strokeWidth="4" fill="none" strokeLinecap="round" />
      <text x="150" y="26" textAnchor="middle">Cut bank: fast, deep, eroding</text><text x="148" y="136" textAnchor="middle">Point bar</text><Lines x={291} y={122} t={['Point bar: slow,', 'sand drops']} anchor="middle" /><text x="282" y="250" textAnchor="middle">Cut bank</text>
      <Arrow x1={34} y1={130} x2={62} y2={116} c="#ffffff" /><Arrow x1={420} y1={94} x2={452} y2={90} c="#ffffff" />
    </Svg>
  ),
  hydrograph: () => (
    <Svg h={290} label="Hydrograph with a tall early peak in a city and a low late peak in a forest">
      <Axes x={50} y={250} w={410} h={210} xl="time" yl="discharge" />
      {[14, 34, 24, 10].map((v, i) => <rect key={i} x={86 + i * 16} y="40" width="15" height={v} fill={water} />)}<text className="t-s" x="160" y="56">rain</text>
      <path d={curve(t => [50 + t * 400, 236 - 160 * bump(t, 0.32, t < 0.32 ? 0.09 : 0.14)])} stroke="#d0633c" strokeWidth="3.5" fill="none" />
      <path d={curve(t => [50 + t * 400, 236 - 74 * bump(t, 0.58, t < 0.58 ? 0.2 : 0.26)])} stroke="#3a8f4d" strokeWidth="3.5" fill="none" />
      <text x="214" y="96" fill="#d0633c">After building: high and early</text><text x="308" y="150">Forest: low and late</text>
      <path className="l-m l-d" d="M118 74V250M178 76V250" /><Arrow x1={118} y1={118} x2={176} y2={118} both /><text className="t-s" x="112" y="136" textAnchor="end">lag time</text>
    </Svg>
  ),
  aquifer: () => (
    <Svg h={320} label="Unconfined and confined aquifers with wells">
      <path d="M16 80C120 70 240 110 464 150V310H16Z" fill="#d9c08a" /><path d="M16 130C140 126 260 146 464 176V190C300 170 140 156 16 170Z" fill="#7fb2d9" />
      <path d="M16 170C140 156 300 170 464 190V216C300 198 140 190 16 200Z" fill="#8a7d6a" /><path d="M16 200C140 190 300 198 464 216V262C300 246 140 240 16 246Z" fill="#4a93c8" /><path d="M16 246C140 240 300 246 464 262V310H16Z" fill="#6d6257" />
      <path d="M150 60V146" stroke="#333" strokeWidth="8" /><path d="M150 134V146" stroke={water} strokeWidth="6" />
      <path d="M360 100V226" stroke="#333" strokeWidth="8" /><path d="M360 84V226" stroke={water} strokeWidth="5" /><path d="M360 86C352 70 340 76 336 92M360 86C368 70 380 76 384 92" stroke={water} strokeWidth="3" fill="none" />
      <path d="M16 62L464 104" stroke="#c0392b" strokeWidth="2" strokeDasharray="7 5" />
      <text x="16" y="46" fill="#c0392b">Pressure surface</text><text x="150" y="42" textAnchor="middle">Well</text><Lines x={400} y={48} t={['Flowing', 'artesian well']} anchor="middle" />
      <text className="t-d" x="196" y="158">Unconfined aquifer</text><text className="t-w" x="40" y="187">Aquitard (clay)</text><text className="t-w" x="190" y="226">Confined aquifer</text><text className="t-w" x="40" y="284">Bedrock</text>
      <text className="t-d t-s" x="24" y="124">water table</text>
    </Svg>
  ),
  lake: () => (
    <Svg h={250} label="Summer layers of a lake with a temperature profile">
      <path d="M16 40H290C280 130 220 226 153 226C86 226 26 130 16 40Z" fill="#8fd0ea" /><path d="M29 96H277C272 112 264 128 256 142H50C42 128 34 112 29 96Z" fill="#4fa3cf" /><path d="M50 142H256C230 192 190 226 153 226C116 226 76 192 50 142Z" fill="#1c4a7c" />
      <g textAnchor="middle"><text className="t-d" x="153" y="72">Epilimnion: warm, mixed</text><text className="t-d" x="153" y="123">Metalimnion</text><text className="t-w" x="153" y="176">Hypolimnion: 4 °C</text></g>
      <Arrow x1={330} y1={40} x2={330} y2={226} /><Arrow x1={330} y1={40} x2={464} y2={40} />
      <path d={line([[446, 40], [444, 92], [430, 104], [366, 132], [352, 146], [348, 224]])} stroke="#d0633c" strokeWidth="3.5" fill="none" />
      <text className="t-s" x="464" y="30" textAnchor="end">temperature</text><text className="t-s" x="330" y="244" textAnchor="middle">depth</text>
    </Svg>
  ),
};

export default drawings;
