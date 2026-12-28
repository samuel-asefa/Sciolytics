import { Arrow, Box, Lines, Svg, curve } from '../kit';
import type { DiagramSet } from './index';

const tint = (t: number) => ['#8fb4ff', '#b9d0ff', '#fff3d0', '#ffd27a', '#f28a4a', '#d0433c'][Math.min(5, Math.floor(t * 6))];

const drawings: DiagramSet = {
  hr: () => (
    <Svg h={390} label="Hertzsprung-Russell diagram with main sequence, giants, supergiants, white dwarfs and the instability strip">
      <rect x="56" y="20" width="408" height="320" rx="6" fill="#141826" />
      <path d="M236 30L300 30L262 200H214Z" fill="#fff" opacity="0.12" />
      {Array.from({ length: 34 }, (_, i) => { const t = i / 33; return <circle key={i} cx={78 + t * 366} cy={56 + t * 246 + Math.sin(t * Math.PI * 2) * -20 + ((i * 7) % 5) * 3 - 6} r={7 - t * 4} fill={tint(t)} />; })}
      {[[372, 132], [390, 120], [404, 138], [418, 112], [386, 146], [352, 150], [426, 130], [336, 158]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="8" fill={x > 380 ? '#f28a4a' : '#ffd27a'} />)}
      {[[120, 38, 0.1], [220, 40, 0.4], [310, 42, 0.6], [404, 46, 0.95], [440, 58, 0.95]].map(([x, y, t]) => <circle key={x} cx={x} cy={y} r="10" fill={tint(t)} />)}
      {[[116, 268], [134, 278], [150, 274], [168, 288], [186, 296], [142, 292]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="#dfe8ff" />)}
      <circle cx="292" cy="196" r="5" fill="#ffe27a" stroke="#fff" strokeWidth="2" />
      <g className="t-w"><text className="t-w" x="306" y="201">Sun</text><text className="t-w" x="330" y="96">Giants</text><text className="t-w" x="236" y="70">Supergiants</text><text className="t-w" x="110" y="320">White dwarfs</text><text className="t-w t-s" x="66" y="150">Main sequence</text><text className="t-w t-s" x="120" y="216">Instability strip</text></g>
      <g className="t-s" textAnchor="middle"><text className="t-s" x="78" y="358">O B</text><text className="t-s" x="180" y="358">A</text><text className="t-s" x="240" y="358">F</text><text className="t-s" x="292" y="358">G</text><text className="t-s" x="350" y="358">K</text><text className="t-s" x="430" y="358">M</text><text className="t-s" x="92" y="380">hotter</text><text className="t-s" x="430" y="380">cooler</text></g>
      <Arrow x1={400} y1={376} x2={124} y2={376} /><Arrow x1={40} y1={330} x2={40} y2={40} /><text className="t-s" transform="translate(26 236) rotate(-90)">luminosity</text>
    </Svg>
  ),
  life: () => (
    <Svg h={300} label="Life cycle of low mass and high mass stars">
      <Box x={14} y={118} w={92} h={56} t={['Gas cloud,', 'protostar']} />
      <circle cx="166" cy="66" r="20" fill="#ffe27a" /><circle cx="262" cy="66" r="34" fill="#f28a4a" /><circle cx="362" cy="66" r="32" fill="none" stroke="#6fc4c0" strokeWidth="9" opacity="0.7" /><circle cx="362" cy="66" r="4" className="f-ink" /><circle cx="446" cy="66" r="8" fill="#c9d8ff" stroke="currentColor" />
      <circle cx="166" cy="222" r="26" fill="#8fb4ff" /><circle cx="262" cy="222" r="42" fill="#d0433c" />
      <path d="M362 178L370 206L396 194L382 218L410 226L382 234L396 258L370 246L362 274L354 246L328 258L342 234L314 226L342 218L328 194L354 206Z" fill="#f0c93a" />
      <circle cx="446" cy="196" r="7" fill="#c9d8ff" stroke="currentColor" /><circle cx="446" cy="252" r="12" fill="#111" stroke="#f28a4a" strokeWidth="2" />
      <Arrow x1={92} y1={114} x2={138} y2={80} /><Arrow x1={92} y1={178} x2={132} y2={206} /><Arrow x1={192} y1={66} x2={222} y2={66} /><Arrow x1={300} y1={66} x2={320} y2={66} /><Arrow x1={402} y1={66} x2={430} y2={66} /><Arrow x1={196} y1={222} x2={214} y2={222} /><Arrow x1={308} y1={222} x2={318} y2={222} size={7} /><Arrow x1={412} y1={214} x2={432} y2={202} /><Arrow x1={412} y1={236} x2={430} y2={246} />
      <g textAnchor="middle" className="t-s"><text className="t-s" x="166" y="116">Sun-like star</text><text className="t-s" x="262" y="118">Red giant</text><text className="t-s" x="362" y="120">Planetary nebula</text><text className="t-s" x="440" y="96">White dwarf</text><text className="t-s" x="160" y="268">Massive star</text><text className="t-s" x="262" y="284">Red supergiant</text><text className="t-s" x="362" y="294">Supernova</text><text className="t-s" x="438" y="180">Neutron star</text><text className="t-s" x="442" y="284">Black hole</text></g>
    </Svg>
  ),
  starburst: () => (
    <Svg h={190} label="Steps from a galaxy encounter to a superwind">
      <g><ellipse cx="62" cy="80" rx="38" ry="14" className="f-mid" transform="rotate(-20 62 80)" /><ellipse cx="94" cy="44" rx="20" ry="8" className="f-mid" transform="rotate(30 94 44)" /></g>
      <g><path d={curve(t => [180 + Math.cos(t * 9) * t * 44, 74 + Math.sin(t * 9) * t * 20])} className="l-ev" /><circle cx="180" cy="74" r="8" className="f-ev" /><Arrow x1={218} y1={74} x2={194} y2={74} /><Arrow x1={142} y1={74} x2={166} y2={74} /></g>
      <g><ellipse cx="298" cy="74" rx="40" ry="14" className="f-soft" />{[[280, 70], [292, 78], [300, 68], [310, 76], [320, 70], [296, 72]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#5a8fff" />)}</g>
      <g><ellipse cx="416" cy="74" rx="42" ry="11" className="f-mid" /><path d="M404 66C394 44 388 30 384 14M428 66C438 44 444 30 448 14M404 82C394 104 388 116 384 132M428 82C438 104 444 116 448 132" stroke="#d0433c" strokeWidth="3" fill="none" strokeLinecap="round" /></g>
      <g textAnchor="middle"><Lines x={72} y={156} t={['1. Two galaxies', 'pass close']} c="t-s" anchor="middle" /><Lines x={184} y={156} t={['2. Gas falls to', 'the center']} c="t-s" anchor="middle" /><Lines x={298} y={156} t={['3. Stars form', 'very fast']} c="t-s" anchor="middle" /><Lines x={416} y={156} t={['4. Supernovae blow', 'a superwind']} c="t-s" anchor="middle" /></g>
    </Svg>
  ),
  ladder: () => (
    <Svg h={250} label="Distance ladder from parallax to Hubble's law">
      {[['Parallax', 'to about 10,000 pc'], ['RR Lyrae, Cepheids', 'to about 40 Mpc'], ['Tully-Fisher', 'to about 100 Mpc or more'], ['Type Ia supernovae', 'to billions of light-years'], ['Hubble’s law', 'far galaxies']].map(([t, s], i) => (
        <g key={t}><rect x={16 + i * 58} y={198 - i * 44} width="216" height="40" rx="9" className={i % 2 ? 'f-mid' : 'f-soft'} /><text className="t-b" x={28 + i * 58} y={215 - i * 44}>{t}</text><text className="t-s" x={28 + i * 58} y={231 - i * 44}>{s}</text></g>
      ))}
      <Arrow x1={300} y1={228} x2={464} y2={110} /><text className="t-s" x="400" y="190">farther</text>
    </Svg>
  ),
};

export default drawings;
