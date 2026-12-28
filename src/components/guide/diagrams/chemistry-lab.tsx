import { Arrow, Axes, Lines, Svg, curve, line } from '../kit';
import type { DiagramSet } from './index';

/** Smooth hill from the reactant level to the product level, h high at the top. */
const hill = (h: number) => (t: number) => {
  const base = 150 + 70 * (1 / (1 + Math.exp(-(t - 0.5) * 16)));
  return [60 + t * 390, base - h * Math.exp(-(((t - 0.46) / 0.13) ** 2))];
};
const mb = (x: number, T: number) => (x * x * Math.exp((-x * x) / T)) / T ** 1.5;

const drawings: DiagramSet = {
  profile: () => (
    <Svg h={290} label="Reaction energy profile with and without a catalyst">
      <Axes x={50} y={264} w={414} h={226} xl="progress of reaction" yl="energy" />
      <path d={curve(hill(120))} stroke="var(--ev)" strokeWidth="3.500" fill="none" /><path d={curve(hill(66))} stroke="#3a8f4d" strokeWidth="3.500" fill="none" strokeDasharray="8 5" />
      <path className="l-m l-d" d="M60 150H440M250 220H440" />
      <text x="64" y="142">Reactants</text><text x="390" y="240">Products</text>
      <Arrow x1={300} y1={150} x2={300} y2={58} both /><path className="l-m l-d" d="M226 56H306" /><text x="308" y="98">E</text><text className="t-s" x="318" y="103">a</text>
      <Arrow x1={420} y1={152} x2={420} y2={218} both /><text x="428" y="190">ΔH</text>
      <text x="150" y="38">Transition state</text><text className="t-s" x="64" y="198">green: with a catalyst</text>
    </Svg>
  ),
  orders: () => (
    <Svg h={210} label="Straight line plots for zero, first and second order">
      {([['Zero order', '[A]', [[0, 20], [100, 90]]], ['First order', 'ln[A]', [[0, 20], [100, 90]]], ['Second order', '1/[A]', [[0, 90], [100, 20]]]] as [string, string, number[][]][]).map(([name, yl, p], i) => (
        <g key={name}><Axes x={24 + i * 156} y={150} w={122} h={110} xl="t" yl={yl} /><path d={line(p.map(([x, y]) => [28 + i * 156 + x, 46 + y]))} stroke="var(--ev)" strokeWidth="3.500" /><text x={84 + i * 156} y="186" textAnchor="middle" className="t-b">{name}</text><text x={84 + i * 156} y="203" textAnchor="middle" className="t-s">slope = {i === 2 ? 'k' : '−k'}</text></g>
      ))}
    </Svg>
  ),
  collect: () => (
    <Svg h={280} label="Gas made in a flask is collected over water in an upside-down tube">
      <path d="M50 120H86V160L122 226H14L50 160Z" className="l" /><path d="M32 194L18 222H118L104 194Z" className="f-mid" />{[[50, 206], [70, 212], [88, 204]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#fff" />)}
      <path className="l" d="M68 118V84H200V236H262V214" />
      <path className="l" d="M170 150V256H400V150" /><rect x="172" y="170" width="226" height="85" fill="#7fb2d9" opacity="0.6" />
      <path d="M244 40H282V216M244 40V216" className="l" /><rect x="246" y="120" width="34" height="94" fill="#7fb2d9" opacity="0.8" /><rect x="246" y="42" width="34" height="78" className="f-soft" />
      {[[262, 196], [266, 168], [258, 142]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="4" fill="#fff" />)}
      <Lines x={300} y={62} t={['Gas you made', '+ water vapor']} /><path className="l-m" d="M296 66H266" />
      <Lines x={410} y={196} t={['Water', 'bath']} /><Lines x={300} y={118} t={['Match the levels', 'before reading']} c="t-s" /><path className="l-m" d="M296 120H284" />
      <text className="t-s" x="68" y="248" textAnchor="middle">metal and acid</text>
    </Svg>
  ),
  boltzmann: () => (
    <Svg h={250} label="Maxwell-Boltzmann speed distributions at low and high temperature with the activation energy marked">
      <Axes x={50} y={216} w={414} h={180} xl="speed" yl="number of particles" />
      <path d={`${curve(t => { const x = 1.9 + t * 1.6; return [54 + x * 114, 214 - 420 * mb(x, 1.9)]; })}L453 214L270.6 214Z`} fill="#d0433c" opacity="0.25" />
      <path d={curve(t => { const x = t * 3.5; return [54 + x * 114, 214 - 420 * mb(x, 0.9)]; })} stroke="#3f8fd0" strokeWidth="3.500" fill="none" /><path d={curve(t => { const x = t * 3.5; return [54 + x * 114, 214 - 420 * mb(x, 1.9)]; })} stroke="#d0433c" strokeWidth="3.500" fill="none" />
      <path className="l l-d" d="M270.6 90V216" /><text x="276" y="100">Enough to react</text><text x="190" y="58">Cooler</text><text x="322" y="132">Hotter</text>
    </Svg>
  ),
};

export default drawings;
