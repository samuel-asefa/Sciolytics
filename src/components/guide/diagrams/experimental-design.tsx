import { Arrow, Axes, Box, Lines, Svg } from '../kit';
import type { DiagramSet } from './index';

const X = (cm: number) => 60 + cm * 7, Y = (mm: number) => 230 - mm * 1.35;

const drawings: DiagramSet = {
  variables: () => (
    <Svg h={236} label="The independent variable goes into the experiment, the dependent variable comes out, controlled variables stay the same">
      <Box x={16} y={48} w={126} h={70} t={['Independent', 'you change it']} c="f-mid" />
      <Box x={184} y={36} w={112} h={94} t={['Experiment']} c="f-gray" />
      <Box x={338} y={48} w={126} h={70} t={['Dependent', 'you measure it']} c="f-mid" />
      <Arrow x1={146} y1={83} x2={180} y2={83} c="l-ev" /><Arrow x1={300} y1={83} x2={334} y2={83} c="l-ev" />
      <text className="t-s" x="79" y="30" textAnchor="middle">release distance</text><text className="t-s" x="401" y="30" textAnchor="middle">how far the cup slides</text>
      <Box x={110} y={168} w={260} h={54} t={['Controlled: kept the same', 'marble, ramp height, cup, table']} />
      <Arrow x1={240} y1={164} x2={240} y2={134} c="l" />
    </Svg>
  ),
  graph: () => (
    <Svg h={300} label="Scatter plot of mean cup slide against release distance with a line of best fit, y equals 2.52 x plus 8.6">
      <text className="t-b" x="250" y="20" textAnchor="middle">Effect of release distance on cup slide</text>
      <Axes x={60} y={230} w={400} h={192} xl="" yl="" />
      {[0, 10, 20, 30, 40, 50].map(v => <g key={v}><path className="l-m" d={`M${X(v)} 230V236`} /><text className="t-s" x={X(v)} y="250" textAnchor="middle">{v}</text></g>)}
      {[25, 50, 75, 100, 125].map(v => <g key={v}><path className="l-m" d={`M54 ${Y(v)}H60`} /><text className="t-s" x="50" y={Y(v) + 4} textAnchor="end">{v}</text></g>)}
      <path className="l-ev" d={`M${X(5)} ${Y(2.52 * 5 + 8.6)}L${X(53)} ${Y(2.52 * 53 + 8.6)}`} />
      {[[10, 32], [20, 60], [30, 86], [40, 110], [50, 133]].map(([a, b]) => <circle key={a} cx={X(a)} cy={Y(b)} r="5" className="f-ink" />)}
      <text className="t-s" x="250" y="272" textAnchor="middle">Release distance (cm)</text>
      <text className="t-s" transform="translate(16 134) rotate(-90)" textAnchor="middle">Mean cup slide (mm)</text>
      <Lines x={290} y={196} t={['y = 2.52x + 8.6']} c="t-b" />
      <text className="t-s t-m" x="250" y="294" textAnchor="middle">Title, names, units, even scale, points not joined.</text>
    </Svg>
  ),
};

export default drawings;
