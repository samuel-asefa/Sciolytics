import { Arrow, Box, Lines, Svg, curve } from '../kit';
import type { DiagramSet } from './index';

const drawings: DiagramSet = {
  flowchart: () => (
    <Svg h={310} label="Flow chart for identifying white powders with iodine, acid and water">
      <Box x={16} y={16} w={140} h={44} t={['Add iodine']} c="f-ev" tc="t-w t-b" /><Box x={16} y={98} w={140} h={44} t={['Add HCl']} c="f-ev" tc="t-w t-b" /><Box x={16} y={180} w={140} h={44} t={['Add water']} c="f-ev" tc="t-w t-b" />
      <Arrow x1={160} y1={38} x2={226} y2={38} /><Arrow x1={160} y1={120} x2={226} y2={120} /><Arrow x1={160} y1={202} x2={226} y2={202} /><Arrow x1={86} y1={62} x2={86} y2={95} /><Arrow x1={86} y1={144} x2={86} y2={177} /><Arrow x1={86} y1={226} x2={86} y2={258} />
      <Box x={230} y={16} w={236} h={44} t={['Blue-black: starch']} /><Box x={230} y={90} w={236} h={60} t={['Fizz, dissolves: NaHCO₃, Na₂CO₃', 'Fizz, stays solid: CaCO₃']} tc="t-s" /><Box x={230} y={176} w={236} h={52} t={['Barely dissolves:', 'CaSO₄, boric acid']} tc="t-s" />
      <Box x={16} y={260} w={450} h={42} t={['Dissolves: use flame, pH, NaOH, Benedict’s and heat change']} tc="t-s" />
      <g className="t-s"><text className="t-s" x="94" y="84">no color</text><text className="t-s" x="94" y="166">no fizz</text><text className="t-s" x="94" y="248">clear</text></g>
    </Svg>
  ),
  hair: () => (
    <Svg h={220} label="Human, cat, bat and rabbit hair showing scale patterns and medulla types">
      {[0, 1, 2, 3].map(i => <rect key={i} x={28 + i * 119} y="16" width="66" height="136" className="f-soft" stroke="var(--ev)" strokeWidth="2" />)}
      {[0, 1, 2, 3, 4, 5, 6].map(k => <path key={k} className="l-m" d={`M28 ${30 + k * 18}Q44 ${22 + k * 18} 60 ${32 + k * 18}T94 ${28 + k * 18}`} />)}
      <path d="M61 22V56M61 70V96M61 112V146" className="l" style={{ strokeWidth: 5 }} />
      {[0, 1, 2, 3, 4, 5, 6].map(k => <g key={k}><path className="l-m" d={`M147 ${40 + k * 17}L158 ${24 + k * 17}L169 ${40 + k * 17}M191 ${40 + k * 17}L202 ${24 + k * 17}L213 ${40 + k * 17}`} />{k < 6 && <circle cx="180" cy={28 + k * 22} r="8" className="f-ink" opacity="0.75" />}</g>)}
      {[0, 1, 2, 3, 4, 5].map(k => <path key={k} className="l" d={`M267 ${40 + k * 21}L276 ${26 + k * 21}L287 ${40 + k * 21}L298 ${26 + k * 21}L309 ${40 + k * 21}L320 ${26 + k * 21}L331 ${40 + k * 21}`} />)}
      {[0, 1, 2, 3, 4, 5, 6].map(k => [0, 1, 2].map(c => <rect key={`${k}${c}`} x={397 + c * 15} y={22 + k * 18} width="11" height="12" className="f-ink" opacity="0.75" />))}
      <g textAnchor="middle"><text className="t-b" x="61" y="174">Human</text><text className="t-b" x="180" y="174">Cat</text><text className="t-b" x="299" y="174">Bat</text><text className="t-b" x="418" y="174">Rabbit</text>
        <Lines x={61} y={192} t={['flat scales,', 'thin medulla']} c="t-s" anchor="middle" /><Lines x={180} y={192} t={['spiny scales,', 'beads']} c="t-s" anchor="middle" /><Lines x={299} y={192} t={['crown-like', 'scales']} c="t-s" anchor="middle" /><Lines x={418} y={192} t={['rows of', 'blocks']} c="t-s" anchor="middle" /></g>
    </Svg>
  ),
  chroma: () => (
    <Svg h={270} label="Paper chromatogram with the start line, solvent front and distances for Rf">
      <path className="l" d="M70 40V250H250V40" /><rect x="72" y="214" width="176" height="35" fill="#7fb2d9" opacity="0.7" />
      <rect x="110" y="24" width="100" height="208" className="f-gray" stroke="currentColor" strokeWidth="1.5" /><path className="l l-d" d="M110 200H210" /><path className="l-m" d="M110 60H210" />
      <ellipse cx="160" cy="116" rx="11" ry="8" fill="#3f6fd0" /><ellipse cx="160" cy="154" rx="11" ry="8" fill="#d0433c" /><ellipse cx="160" cy="88" rx="11" ry="7" fill="#e0b93a" /><circle cx="160" cy="200" r="4" className="f-ink" />
      <Arrow x1={274} y1={198} x2={274} y2={118} both /><Arrow x1={316} y1={198} x2={316} y2={62} both />
      <text x="282" y="172">4.2</text><text x="326" y="134">7.0 cm</text><text x="326" y="64">Solvent front</text><text x="326" y="204">Pencil line</text><path className="l-m" d="M212 60H320M212 200H320" />
      <text x="262" y="238">Solvent, below the line</text><text x="384" y="108" className="t-b">4.2 ÷ 7.0</text><text x="384" y="126" className="t-b">= 0.60</text>
    </Svg>
  ),
  prints: () => (
    <Svg h={200} label="Arch, loop and whorl fingerprint patterns">
      {[80, 240, 400].map(x => <ellipse key={x} cx={x} cy="86" rx="56" ry="74" className="f-soft" stroke="var(--ev)" strokeWidth="2" />)}
      <g className="l" style={{ strokeWidth: 3 }}>{[0, 1, 2, 3, 4, 5].map(k => <path key={k} d={`M${36 + (k > 3 ? k * 3 : 0)} ${112 - k * 14}C60 ${112 - k * 14} 66 ${88 - k * 14} 80 ${88 - k * 13}S100 ${112 - k * 14} ${124 - (k > 3 ? k * 3 : 0)} ${112 - k * 14}`} transform="translate(0 18)" />)}
        {[0, 1, 2, 3].map(k => <path key={k} d={`M${200 + k * 10} 150C${214 + k * 10} 110 ${210 + k * 10} ${46 + k * 15} 246 ${46 + k * 15}C${288 - k * 10} ${46 + k * 15} ${288 - k * 10} 96 ${266 - k * 9} 150`} />)}
        <path d="M290 122L279 110L288 97M279 110L270 122" />
        <path d={curve(t => [400 + Math.cos(t * 19) * t * 30, 80 + Math.sin(t * 19) * t * 38], 90)} /><path d="M354 126L368 116L364 100M368 116L380 130M446 126L432 116L436 100M432 116L420 130" /></g>
      <g textAnchor="middle"><text className="t-b" x="80" y="182">Arch</text><text className="t-b" x="240" y="182">Loop</text><text className="t-b" x="400" y="182">Whorl</text><text className="t-s" x="80" y="197">no delta</text><text className="t-s" x="240" y="197">one delta</text><text className="t-s" x="400" y="197">two deltas</text></g>
    </Svg>
  ),
  glass: () => (
    <Svg h={230} label="Two bullet holes in glass; cracks from the second stop at cracks from the first">
      <rect x="16" y="16" width="300" height="196" rx="6" fill="#bfe0ee" opacity="0.55" stroke="currentColor" />
      <g className="l" style={{ strokeWidth: 1.8 }}><path d="M110 110L16 60M110 110L70 16M110 110L190 16M110 110L230 90M230 90L316 74M110 110L214 212M110 110L90 212M110 110L16 160" /><path d="M250 152L214 93M250 152L316 118M250 152L300 212M250 152L236 212M250 152L166 162M250 152L262 86" /><path d="M86 74C104 64 132 66 146 84C158 104 152 134 134 146C112 158 86 150 76 132C68 112 72 86 86 74Z" /></g>
      <circle cx="110" cy="110" r="9" className="f-ink" /><circle cx="250" cy="152" r="9" className="f-ink" /><text x="104" y="136" className="t-b t-d">1</text><text x="244" y="180" className="t-b t-d">2</text>
      <Lines x={328} y={48} t={['Radial cracks run', 'out from the hole.']} c="t-s" /><Lines x={328} y={100} t={['Concentric cracks', 'make rings.']} c="t-s" /><Lines x={328} y={152} t={['Cracks from 2 stop', 'at cracks from 1,', 'so 1 came first.']} c="t-s" />
    </Svg>
  ),
};

export default drawings;
