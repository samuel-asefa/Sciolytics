import { Arrow, Axes, Lines, Svg, curve } from '../kit';
import type { DiagramSet } from './index';

/** Same radius scale for every moon: the drawing compares layers, not sizes. */
const moons: [string, [number, string][], string][] = [
  ['Europa', [[50, '#e8eef4'], [44, '#3f8fd0'], [34, '#a9835c'], [14, '#6b6b72']], 'thin ice, ocean on rock'],
  ['Ganymede', [[50, '#cfd6dd'], [40, '#3f8fd0'], [35, '#a9c4da'], [26, '#a9835c'], [13, '#6b6b72']], 'ocean between ices'],
  ['Enceladus', [[50, '#eef3f7'], [43, '#3f8fd0'], [36, '#a9835c']], 'ocean on loose rock'],
  ['Titan', [[50, '#e0a94a'], [46, '#dfe6ec'], [38, '#3f8fd0'], [31, '#a9c4da'], [25, '#a9835c']], 'thick air, deep ocean'],
];

const drawings: DiagramSet = {
  hz: () => (
    <Svg h={260} label="Habitable zones around a hot star, the Sun and a red dwarf">
      {([[50, 24, '#a9c8ff', 'Hotter star', 270, 130], [130, 16, '#f0c93a', 'Sun-like star', 150, 74], [210, 9, '#d0433c', 'Red dwarf', 44, 20]] as [number, number, string, string, number, number][]).map(([y, r, c, name, d, w]) => (
        <g key={name}><rect x="40" y={y - 22} width="424" height="44" rx="22" className="f-gray" /><rect x={40 + d} y={y - 22} width={w} height="44" fill="#5aa85a" opacity="0.55" /><circle cx="40" cy={y} r={r} fill={c} /><text className="t-s" x="40" y={y + 40}>{name}</text></g>
      ))}
      <circle cx="222" cy="130" r="7" fill="#3f8fd0" /><text className="t-s" x="222" y="118" textAnchor="middle">Earth</text>
      <circle cx="146" cy="130" r="6" fill="#e0a94a" /><text className="t-s" x="146" y="118" textAnchor="middle">Venus</text><circle cx="290" cy="130" r="5" fill="#c0583c" /><text className="t-s" x="292" y="118" textAnchor="middle">Mars</text>
      <text className="t-s" x="464" y="254" textAnchor="end">Green: liquid water possible on the surface. Not to scale.</text>
    </Svg>
  ),
  disk: () => (
    <Svg h={220} label="Protoplanetary disk with rocky planets inside the frost line and giant planets outside">
      <path d="M60 110C140 90 300 70 464 60V160C300 150 140 130 60 110Z" className="f-soft" />
      <circle cx="46" cy="110" r="30" fill="#f0c93a" /><path d="M210 40V180" className="l l-d" /><text x="210" y="32" textAnchor="middle">Frost line</text>
      {[[96, 4, '#9a8f86'], [122, 7, '#e0a94a'], [150, 7, '#3f8fd0'], [178, 5, '#c0583c'], [256, 24, '#d9a066'], [322, 20, '#e3c98a'], [382, 13, '#8fd0d8'], [432, 13, '#3f6fd0']].map(([x, r, c]) => <circle key={x} cx={+x} cy="110" r={+r} fill={String(c)} />)}
      <Lines x={136} y={190} t={['Hot: rock and metal', 'make small planets']} anchor="middle" /><Lines x={340} y={190} t={['Cold: ice adds mass, so', 'cores pull in gas']} anchor="middle" />
    </Svg>
  ),
  marswater: () => (
    <Svg h={260} label="Evidence for water on Mars: landforms, rocks, minerals and ice">
      {[['Landforms', 'river valleys, deltas,', 'outflow channels', 16, 16], ['Rocks', 'rounded pebbles,', 'layered lake mud', 248, 16], ['Minerals', 'clays, sulfates,', 'hematite spheres', 16, 132], ['Ice today', 'polar caps, buried', 'ice seen by radar', 248, 132]].map(([t, a, b, x, y], i) => (
        <g key={i}><rect x={+x} y={+y} width="216" height="104" rx="14" className="f-soft" /><text className="t-b" x={+x + 88} y={+y + 38}>{t}</text><text className="t-s" x={+x + 88} y={+y + 60}>{a}</text><text className="t-s" x={+x + 88} y={+y + 77}>{b}</text></g>
      ))}
      <path d="M52 34C46 52 64 58 56 76C50 90 40 96 34 106M56 76C62 90 72 94 78 106M58 66C68 66 76 60 82 50" stroke="#3f8fd0" strokeWidth="4" fill="none" strokeLinecap="round" />
      <g fill="#a9835c"><ellipse cx="282" cy="88" rx="16" ry="11" /><ellipse cx="310" cy="92" rx="11" ry="8" /><ellipse cx="298" cy="70" rx="12" ry="9" /></g><path d="M266 44H324M266 52H324" stroke="#a9835c" strokeWidth="4" />
      <g fill="#5b6d86"><circle cx="46" cy="176" r="9" /><circle cx="70" cy="188" r="7" /><circle cx="50" cy="204" r="8" /><circle cx="76" cy="212" r="6" /></g>
      <circle cx="292" cy="184" r="32" fill="#c0583c" /><path d="M270 161A32 32 0 0 1 314 161C304 170 282 170 270 161Z" fill="#fff" /><path d="M280 214A32 32 0 0 0 304 214C298 209 286 209 280 214Z" fill="#fff" />
    </Svg>
  ),
  moons: () => (
    <Svg h={210} label="Layers inside Europa, Ganymede, Enceladus and Titan">
      {moons.map(([name, layers, note], i) => <g key={name}>{layers.map(([r, c]) => <circle key={r} cx={62 + i * 119} cy="66" r={r} fill={c} stroke="rgba(0,0,0,.25)" />)}<text x={62 + i * 119} y="138" textAnchor="middle" className="t-b">{name}</text><Lines x={62 + i * 119} y={156} t={note.split(', ').length > 1 ? note.split(', ') : [note.slice(0, note.lastIndexOf(' ')), note.slice(note.lastIndexOf(' ') + 1)]} c="t-s" anchor="middle" gap={15} /></g>)}
      {[['#dfe6ec', 'ice', 60], ['#3f8fd0', 'liquid water', 124], ['#a9835c', 'rock', 246], ['#6b6b72', 'iron core', 312]].map(([c, t, x]) => <g key={String(t)}><rect x={+x} y="190" width="14" height="14" rx="3" fill={String(c)} stroke="rgba(0,0,0,.25)" /><text className="t-s" x={+x + 20} y="202">{t}</text></g>)}
    </Svg>
  ),
  transit: () => (
    <Svg h={270} label="Light curve dipping as a planet crosses its star">
      <circle cx="240" cy="66" r="50" fill="#f0c93a" />{[110, 206, 240, 274, 370].map((x, i) => <circle key={x} cx={x} cy="72" r="10" fill="#3a3f4a" opacity={i === 2 ? 1 : 0.4} />)}<Arrow x1={130} y1={72} x2={176} y2={72} />
      <Axes x={50} y={236} w={410} h={86} xl="time" yl="" />
      <path d={curve(t => { const x = 50 + t * 390, k = Math.min(1, Math.max(0, (78 - Math.abs(x - 240)) / 22)); return [x, 176 + 34 * k]; }, 80)} stroke="var(--ev)" strokeWidth="3.500" fill="none" />
      <text className="t-s" x="58" y="156">brightness</text><Arrow x1={330} y1={178} x2={330} y2={208} both /><Lines x={342} y={192} t={['depth gives', 'planet size']} c="t-s" gap={15} />
    </Svg>
  ),
};

export default drawings;
