import { Arrow, Svg } from '../kit';
import type { DiagramSet } from './index';

const lanes: [string, number[]][] = [['Ladder', [6, 4, 3, 2, 1.5, 1, 0.5]], ['EcoRI', [6]], ['HindIII', [4, 2]], ['Both', [4, 1.5, 0.5]]];
/** Distance travelled falls with the log of fragment size. */
const run = (kb: number) => 92 + (Math.log(6 / kb) / Math.log(12)) * 210;

const drawings: DiagramSet = {
  fork: () => (
    <Svg h={300} label="Replication fork with helicase, leading strand and lagging strand made of Okazaki fragments">
      <path className="l-ev" d="M20 140H130C170 140 190 60 230 60H460M20 160H130C170 160 190 240 230 240H460" style={{ strokeWidth: 6 }} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} className="l-m" d={`M${34 + i * 17} 142V158`} />)}
      <circle cx="152" cy="150" r="20" fill="#e0a63a" /><text x="126" y="124" textAnchor="middle">Helicase</text>
      <text className="t-s" x="20" y="130">5′</text><text className="t-s" x="20" y="180">3′</text>
      <text className="t-s" x="462" y="56" textAnchor="end">3′</text><text className="t-s" x="462" y="262" textAnchor="end">5′</text>
      <path d="M452 84H240" stroke="#3f8fd0" strokeWidth="6" fill="none" /><Arrow x1={250} y1={84} x2={222} y2={84} c="#3f8fd0" />
      <text x="240" y="110">Leading strand: one smooth run</text>
      <g stroke="#d0633c" strokeWidth="6" fill="none"><path d="M236 216H300M322 216H386M408 216H454" /></g>
      <g stroke="#8a4fc0" strokeWidth="6"><path d="M226 216H240M312 216H326M398 216H412" /></g>
      <Arrow x1={286} y1={216} x2={306} y2={216} c="#d0633c" /><Arrow x1={372} y1={216} x2={392} y2={216} c="#d0633c" />
      <text x="226" y="196">Lagging strand: Okazaki fragments</text>
      <rect x="226" y="276" width="14" height="6" fill="#8a4fc0" /><text className="t-s" x="246" y="283">RNA primer</text>
      <rect x="330" y="276" width="14" height="6" fill="#d0633c" /><text className="t-s" x="350" y="283">new DNA</text>
      <Arrow x1={118} y1={214} x2={60} y2={214} /><text className="t-s" x="89" y="234" textAnchor="middle">fork moves</text>
    </Svg>
  ),
  lac: () => (
    <Svg h={320} label="The lac operon switched off without lactose and on with lactose and low glucose">
      <text className="t-b" x="16" y="24">No lactose: off</text>
      {[[60, 'P', '#3f8fd0'], [110, 'O', '#8a4fc0'], [160, 'lacZ', '#4f9d58'], [262, 'lacY', '#4f9d58'], [364, 'lacA', '#4f9d58']].map(([x, t, c], i) => <g key={i}><rect x={+x} y="70" width={i < 2 ? 48 : 98} height="28" fill={String(c)} opacity={i > 1 ? 0.35 : 1} /><text x={+x + (i < 2 ? 24 : 49)} y="89" textAnchor="middle" className={i > 1 ? 't-i' : 't-w'}>{t}</text></g>)}
      <path className="l-ev" d="M16 84H60M462 84H474" style={{ strokeWidth: 4 }} />
      <ellipse cx="138" cy="58" rx="34" ry="17" fill="#c0392b" /><text x="138" y="62" textAnchor="middle" className="t-w t-s">repressor</text>
      <ellipse cx="74" cy="54" rx="26" ry="15" className="f-gray" /><text x="58" y="58" className="t-s">RNAP</text>
      <text className="t-s" x="180" y="58">The repressor blocks RNA polymerase.</text>
      <text className="t-b" x="16" y="158">Lactose present, glucose low: on</text>
      {[[60, 'P', '#3f8fd0'], [110, 'O', '#8a4fc0'], [160, 'lacZ', '#4f9d58'], [262, 'lacY', '#4f9d58'], [364, 'lacA', '#4f9d58']].map(([x, t, c], i) => <g key={i}><rect x={+x} y="212" width={i < 2 ? 48 : 98} height="28" fill={String(c)} /><text x={+x + (i < 2 ? 24 : 49)} y="231" textAnchor="middle" className="t-w">{t}</text></g>)}
      <path className="l-ev" d="M16 226H60M462 226H474" style={{ strokeWidth: 4 }} />
      <circle cx="36" cy="202" r="16" fill="#e0a63a" /><text x="36" y="206" textAnchor="middle" className="t-d t-s">CAP</text>
      <ellipse cx="92" cy="196" rx="28" ry="15" className="f-gray" /><text x="92" y="200" textAnchor="middle" className="t-s">RNAP</text>
      <Arrow x1={126} y1={194} x2={200} y2={194} c="#4f9d58" /><text className="t-s" x="210" y="198">all three genes are transcribed</text>
      <ellipse cx="70" cy="288" rx="34" ry="17" fill="#c0392b" /><circle cx="102" cy="279" r="8" fill="#e0c25a" /><text x="70" y="292" textAnchor="middle" className="t-w t-s">repressor</text>
      <text x="118" y="292">Allolactose binds the repressor, which lets go.</text>
    </Svg>
  ),
  gel: () => (
    <Svg h={330} label="Agarose gel with a ladder and three digests of a six kilobase plasmid">
      <rect x="90" y="40" width="330" height="280" rx="10" fill="#1d2733" />
      {lanes.map(([name, bands], i) => {
        const x = 112 + i * 78;
        return <g key={name}><text x={x + 28} y="30" textAnchor="middle">{name}</text><rect x={x} y="54" width="56" height="9" fill="#0d1218" />{bands.map(b => <rect key={b} x={x} y={run(b)} width="56" height="6" rx="2" fill={i ? '#ffd27a' : '#a9c8ea'} />)}</g>;
      })}
      {lanes[0][1].map(b => <text key={b} className="t-s" x="82" y={run(b) + 7} textAnchor="end">{b} kb</text>)}
      <Arrow x1={446} y1={70} x2={446} y2={290} /><text x="446" y="56" textAnchor="middle">−</text><text x="446" y="312" textAnchor="middle">+</text>
    </Svg>
  ),
};

export default drawings;
