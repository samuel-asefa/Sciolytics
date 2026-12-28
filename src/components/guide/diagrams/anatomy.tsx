import { Arrow, Box, Lines, Svg } from '../kit';
import type { DiagramSet } from './index';

const curve = (half: number) => {
  // Hill curve for hemoglobin, n = 2.7, drawn from 0 to 100 mmHg
  let d = '';
  for (let p = 0; p <= 100; p += 2) {
    const s = p ** 2.7 / (p ** 2.7 + half ** 2.7);
    d += `${p ? 'L' : 'M'}${(60 + p * 3.7).toFixed(1)} ${(230 - s * 190).toFixed(1)}`;
  }
  return d;
};

const drawings: DiagramSet = {
  airway: () => (
    <Svg h={330} label="Airway from nasal cavity to alveoli, with the right lung showing three lobes and the left lung two">
      <path className="f-soft" d="M150 120C96 140 70 210 76 290C110 306 170 302 206 282V170C196 150 176 126 150 120Z" />
      <path className="f-soft" d="M330 120C384 140 410 210 404 290C372 304 326 300 300 282C312 262 306 246 274 240V170C284 150 304 126 330 120Z" />
      <path className="l-m" d="M80 232C120 214 166 210 206 216M104 172C140 196 176 200 206 186M276 214C320 224 370 236 406 258" />
      <path className="l-ev" strokeWidth="10" d="M240 60V160M240 160L180 206M240 160L304 204" style={{ strokeWidth: 11 }} />
      <path className="l-ev" d="M180 206L150 206M180 206L166 246M166 246L140 262M166 246L176 274M150 206L118 190M304 204L340 200M304 204L324 246M324 246L352 262M324 246L318 272M340 200L366 184" style={{ strokeWidth: 5 }} />
      <path d="M232 76H248M232 90H248M232 104H248M232 118H248M232 132H248" stroke="var(--bg-white)" strokeWidth="2.5" />
      <g className="f-mid"><circle cx="112" cy="186" r="9" /><circle cx="134" cy="266" r="9" /><circle cx="178" cy="280" r="9" /><circle cx="372" cy="180" r="9" /><circle cx="358" cy="266" r="9" /><circle cx="316" cy="278" r="9" /></g>
      <path className="f-mid" d="M222 20C232 8 250 8 258 22L254 60H226Z" />
      <text x="272" y="30">Nasal cavity and pharynx</text>
      <text x="272" y="58">Larynx</text>
      <text x="272" y="100">Trachea (C-shaped rings)</text>
      <path className="l-m" d="M268 26H256M268 54H252M268 96H250" />
      <text x="20" y="120">Primary bronchus</text><path className="l-m" d="M128 126L196 186" />
      <text x="10" y="196">Alveoli</text><path className="l-m" d="M60 192L100 188" />
      <text x="110" y="322" className="t-m">Right lung: 3 lobes</text>
      <text x="292" y="322" className="t-m">Left lung: 2 lobes</text>
    </Svg>
  ),
  spirogram: () => (
    <Svg h={290} label="Spirometer trace showing tidal volume, reserve volumes, residual volume and the capacities they add up to">
      <path className="l-m" d="M50 20V262H330" />
      <g className="l-m l-d"><path d="M50 40H330M50 139H330M50 160H330M50 205H330" /></g>
      <path className="l-ev" d="M56 160C66 160 66 139 76 139S86 160 96 160S106 139 116 139S126 160 136 160S150 40 172 40S196 205 218 205S238 139 250 139S260 160 270 160S280 139 290 139S300 160 312 160" />
      <rect x="51" y="205" width="279" height="56" className="f-gray" />
      <text x="60" y="238" className="t-m">Air that never leaves</text>
      <Lines x={344} y={86} t={['IRV', '3,000 mL']} />
      <Lines x={344} y={146} t={['TV 500 mL']} />
      <Lines x={344} y={182} t={['ERV 1,100 mL']} />
      <Lines x={344} y={230} t={['RV', '1,200 mL']} />
      <Arrow x1={456} y1={40} x2={456} y2={205} both />
      <text x="452" y="26" textAnchor="middle" className="t-b">VC</text>
      <text x="190" y="284" textAnchor="middle" className="t-m">Time</text>
      <text x="20" y="150" textAnchor="middle" className="t-m" transform="rotate(-90 24 150)">Volume in lungs</text>
    </Svg>
  ),
  bohr: () => (
    <Svg h={280} label="Oxygen binding curve of hemoglobin with a right-shifted curve below it">
      <path className="l-m" d="M60 30V230H440" />
      <path className="l-ev" d={curve(26)} />
      <path className="l l-d" d={curve(36)} />
      <path className="l-m l-d" d="M208 230V60" />
      <text x="124" y="66" className="t-b">Normal</text>
      <text x="268" y="150">Warmer, more acid,</text><text x="268" y="167">more CO₂</text>
      <Arrow x1={170} y1={112} x2={206} y2={112} c="l" />
      <text x="208" y="248" textAnchor="middle">40</text><text x="430" y="248" textAnchor="middle">100</text>
      <text x="54" y="46" textAnchor="end">100%</text><text x="54" y="234" textAnchor="end">0</text>
      <text x="250" y="270" textAnchor="middle" className="t-m">Oxygen pressure (mmHg); 40 is resting tissue</text>
      <text x="16" y="140" textAnchor="middle" className="t-m" transform="rotate(-90 20 140)">Hemoglobin full</text>
    </Svg>
  ),
  gut: () => (
    <Svg h={400} label="Digestive tract from mouth to anus with liver, gallbladder and pancreas">
      <path className="l-ev" d="M222 34C240 40 244 60 242 90V150" style={{ strokeWidth: 9 }} />
      <path className="f-mid" d="M238 146C262 130 300 146 296 184C292 220 262 232 234 224C222 220 220 206 232 202C250 200 256 184 246 170C240 160 236 154 238 146Z" />
      <path className="f-ev" d="M120 160C150 140 210 142 232 156C232 186 200 206 160 212C130 214 112 190 120 160Z" opacity="0.75" />
      <ellipse cx="190" cy="212" rx="9" ry="14" fill="#4f9d58" />
      <path d="M214 236C236 226 268 232 292 218C296 226 290 238 272 244C250 252 226 254 214 250Z" fill="#e0a63a" />
      <path className="l" d="M232 208C210 216 204 236 214 256C230 270 280 252 282 272C284 290 214 272 212 290C210 308 284 292 282 310C280 326 220 312 196 318" style={{ strokeWidth: 7 }} opacity="0.55" />
      <path fill="none" stroke="var(--ev)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" d="M184 326C166 330 160 318 162 300V262C164 246 200 262 240 262S308 246 310 262V322C308 344 262 336 250 352V376" />
      <text x="20" y="40">Mouth</text><path className="l-m" d="M66 36H214" />
      <text x="272" y="96">Esophagus</text><path className="l-m" d="M268 92H250" />
      <text x="330" y="180">Stomach</text><path className="l-m" d="M326 176H298" />
      <text x="20" y="176">Liver</text><path className="l-m" d="M58 172H118" />
      <text x="20" y="218">Gallbladder</text><path className="l-m" d="M100 214H180" />
      <text x="330" y="226">Pancreas</text><path className="l-m" d="M326 222H294" />
      <text x="20" y="296">Large</text><text x="20" y="313">intestine</text><path className="l-m" d="M84 300H154" />
      <text x="338" y="296">Small</text><text x="338" y="313">intestine</text><path className="l-m" d="M334 298H284" />
      <text x="20" y="356">Appendix end (cecum)</text><path className="l-m" d="M166 350L178 336" />
      <text x="272" y="378">Rectum</text><path className="l-m" d="M268 374H258" />
    </Svg>
  ),
  immune: () => (
    <Svg h={330} label="Dendritic cell activates helper T cells, which help cytotoxic T cells kill infected cells and B cells make antibodies">
      <Box x={150} y={8} w={180} h={44} t={['Dendritic cell shows', 'antigen on MHC II']} />
      <Arrow x1={240} y1={54} x2={240} y2={80} />
      <Box x={150} y={84} w={180} h={40} t={['CD4 helper T cell']} c="f-ev" tc="t-w t-b" />
      <Arrow x1={196} y1={126} x2={122} y2={158} />
      <Arrow x1={284} y1={126} x2={358} y2={158} />
      <text x="116" y="140" textAnchor="middle" className="t-m">cytokines</text>
      <text x="364" y="140" textAnchor="middle" className="t-m">cytokines</text>
      <Box x={20} y={162} w={190} h={40} t={['CD8 cytotoxic T cell']} c="f-mid" />
      <Box x={270} y={162} w={190} h={40} t={['B cell']} c="f-mid" />
      <Arrow x1={115} y1={204} x2={115} y2={230} />
      <Arrow x1={330} y1={204} x2={312} y2={230} />
      <Arrow x1={400} y1={204} x2={418} y2={230} />
      <Box x={20} y={234} w={190} h={52} t={['Kills infected cells', '(perforin, granzymes)']} />
      <Box x={246} y={234} w={112} h={52} t={['Plasma cells:', 'antibodies']} />
      <Box x={366} y={234} w={100} h={52} t={['Memory', 'cells']} />
      <text x="115" y="312" textAnchor="middle" className="t-b">Cell-mediated</text>
      <text x="356" y="312" textAnchor="middle" className="t-b">Humoral</text>
    </Svg>
  ),
  antibody: () => (
    <Svg h={270} label="Y-shaped antibody with two heavy chains, two light chains, variable tips and a constant stem">
      <g strokeWidth="16" strokeLinecap="round" fill="none">
        <path d="M228 236V140L160 52M252 236V140L320 52" stroke="color-mix(in srgb, var(--ev) 55%, var(--bg-white))" />
        <path d="M186 130L132 60M294 130L348 60" stroke="color-mix(in srgb, var(--ev) 25%, var(--bg-white))" />
        <path d="M172 68L160 52M308 68L320 52M144 76L132 60M336 76L348 60" stroke="#e0a63a" />
      </g>
      <path className="l" d="M228 160H252M228 176H252M196 122L208 112M284 122L272 112" />
      <text x="146" y="26" textAnchor="middle">Antigen fits here</text><path className="l-m" d="M146 32V46" />
      <text x="20" y="112">Light chain</text><path className="l-m" d="M100 108H156" />
      <text x="20" y="196">Heavy chain</text><path className="l-m" d="M106 192H218" />
      <text x="330" y="112">Variable tip (gold)</text><path className="l-m" d="M352 98L344 78" />
      <text x="292" y="172">Disulfide bonds</text><path className="l-m" d="M288 168H256" />
      <Lines x={292} y={212} t={['Constant stem (Fc):', 'binds to immune cells']} />
    </Svg>
  ),
};

export default drawings;
