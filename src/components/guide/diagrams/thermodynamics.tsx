import { Arrow, Axes, Lines, Svg, line } from '../kit';
import type { DiagramSet } from './index';

const hot = '#d0433c', cool = '#3f8fd0';
/** Heating curve: energy added across, temperature up. */
const curvePts = [[52, 206], [92, 176], [168, 176], [214, 120], [410, 120], [448, 86]];

const drawings: DiagramSet = {
  heating: () => (
    <Svg h={300} label="Heating curve for water with flat sections at melting and boiling">
      <Axes x={50} y={244} w={414} h={200} xl="energy added" yl="temperature" />
      <path d={line(curvePts)} stroke="var(--ev)" strokeWidth="3.500" fill="none" strokeLinejoin="round" />
      <path className="l-m l-d" d="M50 176H92M50 120H214" />
      <text className="t-s" x="44" y="181" textAnchor="end">0 °C</text><text className="t-s" x="44" y="125" textAnchor="end">100 °C</text>
      <text className="t-s" x="60" y="228">ice</text><text className="t-s" x="130" y="198" textAnchor="middle">melting</text><text className="t-s" x="190" y="152">water</text><text className="t-s" x="300" y="112" textAnchor="middle">boiling</text><text className="t-s" x="420" y="78">steam</text>
      <text className="t-s" x="150" y="286" textAnchor="middle">melting takes 334 J/g</text><text className="t-s" x="330" y="286" textAnchor="middle">boiling takes 2,260 J/g</text>
      <Lines x={264} y={40} t={['Flat means a phase change: the energy', 'breaks bonds, so the temperature holds still.']} c="t-s" anchor="middle" />
    </Svg>
  ),
  transfer: () => (
    <Svg h={250} label="Conduction, convection and radiation, each with the way to slow it down">
      {[0, 1, 2].map(i => <rect key={i} x={16 + i * 156} y="16" width="140" height="150" rx="12" className="f-soft" />)}
      <rect x="30" y="92" width="112" height="22" rx="4" fill="#b9b2a4" />
      {[46, 70, 94, 118].map((x, k) => <Arrow key={x} x1={x} y1={103} x2={x + 18} y2={103} c={k < 2 ? hot : '#c98a3c'} size={6} />)}
      <path d="M30 92V114" stroke={hot} strokeWidth="6" /><path d="M142 92V114" stroke={cool} strokeWidth="6" />
      <path className="l" d="M186 140H298V60H186Z" /><rect x="188" y="62" width="108" height="76" fill="#cfe6f2" />
      <path d="M210 130C204 104 220 88 240 86C262 84 276 100 272 122" stroke={hot} strokeWidth="3" fill="none" /><Arrow x1={262} y1={112} x2={272} y2={130} c={cool} size={7} /><Arrow x1={214} y1={112} x2={208} y2={92} c={hot} size={7} />
      <rect x="196" y="140" width="92" height="9" fill={hot} />
      <circle cx="388" cy="96" r="26" fill={hot} />{[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = (i / 8) * Math.PI * 2; return <Arrow key={i} x1={388 + Math.cos(a) * 32} y1={96 + Math.sin(a) * 32} x2={388 + Math.cos(a) * 54} y2={96 + Math.sin(a) * 54} c="#e0a63a" size={6} />; })}
      <g textAnchor="middle"><text className="t-b" x="86" y="190">Conduction</text><text className="t-b" x="242" y="190">Convection</text><text className="t-b" x="398" y="190">Radiation</text>
        <Lines x={86} y={212} t={['touch; stop it with', 'thick, low-k layers']} c="t-s" anchor="middle" /><Lines x={242} y={212} t={['moving fluid; stop it', 'with small sealed pockets']} c="t-s" anchor="middle" /><Lines x={398} y={212} t={['infrared; stop it with', 'a shiny surface']} c="t-s" anchor="middle" /></g>
    </Svg>
  ),
};

export default drawings;
