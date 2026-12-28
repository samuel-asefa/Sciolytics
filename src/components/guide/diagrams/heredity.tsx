import { Arrow, Svg } from '../kit';
import type { DiagramSet } from './index';

/** A pair of sister chromatids. */
const X = ({ x, y, c, s = 1 }: { x: number; y: number; c: string; s?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-6 -15L6 15M6 -15L-6 15" stroke={c} strokeWidth="5" strokeLinecap="round" />
);
const I = ({ x, y, c }: { x: number; y: number; c: string }) => <path d={`M${x} ${y - 9}V${y + 9}`} stroke={c} strokeWidth="5" strokeLinecap="round" />;
const A = '#d0633c', B = '#3f8fd0';

const drawings: DiagramSet = {
  punnett: () => (
    <Svg h={250} label="Punnett square of Yy crossed with Yy giving three yellow to one green">
      <g className="t-m" textAnchor="middle"><text x="190" y="44">Y</text><text x="280" y="44">y</text><text x="118" y="106">Y</text><text x="118" y="196">y</text></g>
      <text className="t-s" x="235" y="20" textAnchor="middle">one parent: Yy</text><text className="t-s" x="20" y="150">other</text><text className="t-s" x="20" y="164">parent: Yy</text>
      {[['YY', 145, 56], ['Yy', 235, 56], ['Yy', 145, 146], ['yy', 235, 146]].map(([g, x, y], i) => (
        <g key={i}><rect x={+x} y={+y} width="90" height="90" className="f-soft" stroke="var(--ev)" strokeWidth="2" /><circle cx={+x + 45} cy={+y + 36} r="20" fill={i === 3 ? '#6aa84f' : '#f0c93a'} /><text x={+x + 45} y={+y + 77} textAnchor="middle">{g}</text></g>
      ))}
      <circle cx="356" cy="110" r="11" fill="#f0c93a" /><text x="374" y="115">yellow, 3 of 4</text>
      <circle cx="356" cy="146" r="11" fill="#6aa84f" /><text x="374" y="151">green, 1 of 4</text>
    </Svg>
  ),
  pedigree: () => (
    <Svg h={290} label="Three generation pedigree of a recessive trait">
      <g className="l"><path d="M126 50H214M170 50V96M90 96H250M90 96V116M170 96V116M250 96V116" fill="none" /><path d="M264 132H336M300 132V178M240 178H360M240 178V198M300 178V198M360 178V198" fill="none" /></g>
      <g stroke="var(--ev)" strokeWidth="3"><rect x="94" y="34" width="32" height="32" className="f-soft" /><circle cx="230" cy="50" r="17" className="f-soft" />
        <rect x="74" y="116" width="32" height="32" className="f-soft" /><circle cx="170" cy="133" r="17" className="f-ev" /><rect x="234" y="116" width="32" height="32" className="f-soft" /><circle cx="352" cy="133" r="17" className="f-soft" />
        <circle cx="240" cy="214" r="17" className="f-soft" /><rect x="284" y="198" width="32" height="32" className="f-ev" /><circle cx="360" cy="214" r="17" className="f-soft" /></g>
      <g textAnchor="middle"><text x="110" y="24">Aa</text><text x="230" y="24">Aa</text><text x="90" y="166">A_</text><text x="170" y="168">aa</text><text x="250" y="166">Aa</text><text x="352" y="168">Aa</text><text x="240" y="250">A_</text><text x="300" y="250">aa</text><text x="360" y="250">A_</text></g>
      <g className="t-m"><text x="20" y="56">I</text><text x="20" y="138">II</text><text x="20" y="220">III</text></g>
      <text className="t-s" x="20" y="280">Unaffected parents with affected children: the trait is recessive.</text>
    </Svg>
  ),
  meiosis: () => (
    <Svg h={390} label="Mitosis makes two identical cells and meiosis makes four different haploid cells">
      <text className="t-b" x="120" y="22" textAnchor="middle">Mitosis</text><text className="t-b" x="360" y="22" textAnchor="middle">Meiosis</text>
      <path className="l-m" d="M240 30V380" strokeDasharray="5 5" />
      <g className="f-soft" stroke="var(--ev)" strokeWidth="2.500"><circle cx="120" cy="80" r="42" /><circle cx="70" cy="240" r="34" /><circle cx="170" cy="240" r="34" />
        <circle cx="360" cy="80" r="42" /><circle cx="306" cy="200" r="34" /><circle cx="414" cy="200" r="34" /><circle cx="276" cy="320" r="24" /><circle cx="332" cy="320" r="24" /><circle cx="388" cy="320" r="24" /><circle cx="444" cy="320" r="24" /></g>
      <X x={106} y={80} c={A} /><X x={136} y={80} c={B} />
      <I x={60} y={240} c={A} /><I x={80} y={240} c={B} /><I x={160} y={240} c={A} /><I x={180} y={240} c={B} />
      <X x={350} y={80} c={A} /><X x={370} y={80} c={B} />
      <X x={306} y={200} c={A} /><X x={414} y={200} c={B} />
      <path d="M311 206L312 215" stroke={B} strokeWidth="5" strokeLinecap="round" /><path d="M409 206L408 215" stroke={A} strokeWidth="5" strokeLinecap="round" />
      <I x={276} y={320} c={A} /><I x={332} y={320} c={A} /><I x={388} y={320} c={B} /><I x={444} y={320} c={B} />
      <path d="M332 324V329" stroke={B} strokeWidth="5" strokeLinecap="round" /><path d="M388 324V329" stroke={A} strokeWidth="5" strokeLinecap="round" />
      <Arrow x1={104} y1={128} x2={78} y2={198} /><Arrow x1={136} y1={128} x2={162} y2={198} />
      <Arrow x1={344} y1={126} x2={318} y2={162} /><Arrow x1={376} y1={126} x2={402} y2={162} />
      <Arrow x1={298} y1={238} x2={282} y2={290} /><Arrow x1={314} y1={238} x2={328} y2={290} /><Arrow x1={406} y1={238} x2={392} y2={290} /><Arrow x1={422} y1={238} x2={438} y2={290} />
      <text x="120" y="304" textAnchor="middle">2 cells, identical</text><text x="120" y="324" textAnchor="middle">same number as the parent</text>
      <text x="360" y="368" textAnchor="middle">4 different cells, half the number</text>
    </Svg>
  ),
};

export default drawings;
