import { Arrow, Axes, Lines, Svg, line } from '../kit';
import type { DiagramSet } from './index';

const drawings: DiagramSet = {
  windows: () => (
    <Svg h={240} label="Atmospheric transmission from ultraviolet to microwave with open windows in the visible, thermal infrared and microwave">
      <defs><linearGradient id="rs-vis"><stop stopColor="#5a3fc0" /><stop offset="0.35" stopColor="#3f8fd0" /><stop offset="0.55" stopColor="#4fa34f" /><stop offset="0.75" stopColor="#f0c93a" /><stop offset="1" stopColor="#d0433c" /></linearGradient></defs>
      <rect x="60" y="180" width="50" height="20" fill="#8a7dc0" /><rect x="110" y="180" width="56" height="20" fill="url(#rs-vis)" /><rect x="166" y="180" width="62" height="20" fill="#b0584f" /><rect x="228" y="180" width="100" height="20" fill="#d0733c" /><rect x="328" y="180" width="136" height="20" fill="#7f8a99" />
      <g className="t-s" textAnchor="middle"><text className="t-s t-w" x="85" y="195">UV</text><text className="t-s" x="138" y="216">visible</text><text className="t-s t-w" x="197" y="195">NIR</text><text className="t-s t-w" x="278" y="195">thermal IR</text><text className="t-s t-w" x="396" y="195">microwave</text></g>
      <path d={line([[60, 170], [84, 168], [100, 110], [116, 60], [166, 50], [172, 90], [178, 56], [192, 120], [200, 60], [212, 150], [220, 80], [230, 160], [246, 166], [258, 74], [276, 60], [292, 92], [300, 70], [314, 150], [326, 168], [350, 168], [372, 110], [392, 54], [464, 44]])} stroke="var(--ev)" strokeWidth="3" fill="none" strokeLinejoin="round" />
      <Arrow x1={60} y1={174} x2={60} y2={34} /><text className="t-s" x="16" y="24">share that gets through</text>
      <text x="196" y="36" textAnchor="middle" className="t-s">visible and NIR</text><text x="276" y="50" textAnchor="middle" className="t-s">8 to 14 µm</text><text x="424" y="34" textAnchor="middle" className="t-s">radar</text>
      <text className="t-s" x="60" y="234">0.3 µm</text><text className="t-s" x="464" y="234" textAnchor="end">longer wavelength</text>
    </Svg>
  ),
  orbits: () => (
    <Svg h={250} label="Polar orbit close to Earth and geostationary orbit far away over the equator">
      <circle cx="140" cy="130" r="46" fill="#3f8fd0" /><path d="M112 108C124 92 146 96 150 110C156 122 138 128 130 140C118 146 106 126 112 108ZM160 142C172 136 180 146 174 156C166 164 154 156 160 142Z" fill="#5aa85a" /><path className="l-m l-d" d="M94 130H186" />
      <ellipse cx="140" cy="130" rx="16" ry="60" className="l-ev" /><rect x="133" y="62" width="14" height="10" className="f-ink" /><path className="l" d="M122 67H132M148 67H158" />
      <ellipse cx="140" cy="130" rx="250" ry="26" className="l-m" strokeDasharray="6 5" /><rect x="382" y="125" width="16" height="11" className="f-ink" /><path className="l" d="M368 130H380M400 130H412" />
      <path className="l-m" d="M382 126L156 88M382 136L156 172" /><Lines x={140} y={26} t={['Polar: about 700 km up,', '100 minutes per orbit']} anchor="middle" />
      <Lines x={390} y={164} t={['Geostationary:', '35,786 km up,', 'over the equator']} anchor="middle" /><text className="t-s" x="16" y="240">Distances are not to scale.</text>
    </Svg>
  ),
  signatures: () => (
    <Svg h={290} label="Reflectance curves of vegetation, soil, water and snow from blue to shortwave infrared">
      <rect x="60" y="30" width="26" height="220" fill="#3f8fd0" opacity="0.16" /><rect x="86" y="30" width="26" height="220" fill="#4fa34f" opacity="0.16" /><rect x="112" y="30" width="26" height="220" fill="#d0433c" opacity="0.16" />
      <Axes x={50} y={250} w={414} h={216} xl="µm" yl="reflectance" />
      <path d={line([[60, 240], [86, 236], [98, 222], [112, 236], [134, 240], [146, 140], [170, 122], [220, 124], [250, 150], [272, 134], [300, 200], [330, 166], [370, 184], [396, 226], [440, 208]])} stroke="#3a8f4d" strokeWidth="3.500" fill="none" strokeLinejoin="round" />
      <path d={line([[60, 228], [140, 206], [220, 178], [300, 164], [380, 160], [440, 166]])} stroke="#a8763e" strokeWidth="3.500" fill="none" />
      <path d={line([[60, 232], [98, 238], [140, 246], [220, 249], [440, 249]])} stroke="#3f8fd0" strokeWidth="3.500" fill="none" />
      <path d={line([[60, 46], [140, 50], [200, 72], [236, 100], [272, 130], [298, 226], [330, 214], [370, 232], [440, 238]])} stroke="var(--text-tertiary)" strokeWidth="3.500" fill="none" strokeLinejoin="round" />
      <text x="190" y="58">Snow</text><text x="168" y="114">Plants</text><text x="386" y="150">Dry soil</text><text x="160" y="240">Water</text>
      <g className="t-s"><text className="t-s" x="66" y="268">0.5</text><text className="t-s" x="128" y="268">0.7</text><text className="t-s" x="210" y="268">1.0</text><text className="t-s" x="318" y="268">1.6</text></g>
    </Svg>
  ),
  budget: () => (
    <Svg h={290} label="Earth energy budget: 30 percent reflected, 23 absorbed by air, 47 absorbed by the surface">
      <rect x="16" y="236" width="448" height="40" fill="#5aa85a" /><rect x="16" y="110" width="448" height="70" fill="#3f8fd0" opacity="0.16" /><text className="t-s" x="456" y="126" textAnchor="end">atmosphere</text>
      <circle cx="40" cy="36" r="22" fill="#f0c93a" /><text x="70" y="30">Sunlight: 100</text>
      <Arrow x1={60} y1={60} x2={112} y2={232} c="#e0a63a" /><Arrow x1={76} y1={114} x2={150} y2={44} c="#e0a63a" />
      <Lines x={156} y={56} t={['30 reflected', '(clouds, ice, land)']} /><Arrow x1={92} y1={156} x2={156} y2={156} c="#e0a63a" /><text x="164" y="160">23 into the air</text>
      <text className="t-d" x="124" y="262">47 into the ground</text>
      <Arrow x1={330} y1={232} x2={330} y2={176} c="#d0433c" /><Arrow x1={330} y1={112} x2={330} y2={48} c="#d0433c" /><Arrow x1={400} y1={150} x2={400} y2={230} c="#d0433c" />
      <Lines x={344} y={56} t={['70 leaves', 'as infrared']} /><Lines x={412} y={194} t={['some', 'returns']} />
    </Svg>
  ),
};

export default drawings;
