import { Lines, Svg, line } from '../kit';
import type { DiagramSet } from './index';

const bond = 'var(--ev)';
/** One turn of a helix drawn as a flattened sine, used for the alpha helix sketch. */
const helix = (x0: number, y0: number, turns: number, w: number, h: number) =>
  line(Array.from({ length: turns * 24 + 1 }, (_, i) => {
    const t = i / (turns * 24);
    return [x0 + t * w, y0 + Math.sin(t * turns * Math.PI * 2) * h];
  }));

const drawings: DiagramSet = {
  aminoacid: () => (
    <Svg h={290} label="A generic amino acid and the peptide bond that joins two of them">
      <g strokeLinecap="round">
        <path className="l" d="M172 78V108M172 108H112M172 108H232M172 108V146" style={{ strokeWidth: 2.5 }} />
        <circle cx="172" cy="108" r="19" className="f-ev" stroke={bond} strokeWidth="2" />
        <text className="t-w" x="172" y="114" textAnchor="middle">C</text>
        <text x="172" y="72" textAnchor="middle">H</text>
        <text x="104" y="114" textAnchor="end">H₃N⁺</text>
        <text x="240" y="114">COO⁻</text>
        <circle cx="172" cy="170" r="22" className="f-soft" stroke={bond} strokeWidth="2" strokeDasharray="5 4" />
        <text className="t-b" x="172" y="176" textAnchor="middle">R</text>
      </g>
      <Lines x={300} y={84} t={['The alpha carbon carries', 'all four groups. Only R', 'changes between the', '20 amino acids.']} c="t-s" />
      <text className="t-s" x="172" y="214" textAnchor="middle">side chain</text>
      <path className="l-m l-d" d="M48 240H432" />
      <Lines x={240} y={266} t={['Peptide bond: the acid end of one joins the amine', 'end of the next, and a water molecule leaves.']} c="t-s" anchor="middle" />
    </Svg>
  ),
  secondary: () => (
    <Svg h={280} label="Alpha helix held by hydrogen bonds along one chain, and an antiparallel beta sheet held between strands">
      <path d={helix(36, 92, 4, 168, 28)} stroke={bond} strokeWidth="4" fill="none" />
      {[0, 1, 2, 3].map(i => <path key={i} className="l-d" d={`M${44 + i * 42} 92H${80 + i * 42}`} stroke="#c0392b" strokeWidth="2" />)}
      <text className="t-b" x="130" y="42" textAnchor="middle">Alpha helix</text>
      <Lines x={130} y={150} t={['3.6 residues per turn', '1.5 Å rise per residue', 'C=O of i bonds to N-H of i + 4']} c="t-s" anchor="middle" />
      <path d="M278 92H426L440 104L426 116H278Z" className="f-ev" stroke={bond} strokeWidth="2" />
      <path d="M440 152H292L278 164L292 176H440Z" className="f-ev" stroke={bond} strokeWidth="2" />
      {[310, 350, 390, 430].map(x => <path key={x} className="l-d" d={`M${x} 118V150`} stroke="#c0392b" strokeWidth="2" />)}
      <text className="t-b" x="360" y="42" textAnchor="middle">Beta sheet</text>
      <Lines x={360} y={214} t={['Antiparallel strands run', 'opposite ways; bonds between', 'strands, not within one']} c="t-s" anchor="middle" />
      <g><path className="l-d" d="M30 258H60" stroke="#c0392b" strokeWidth="2" /><text className="t-s" x="68" y="263">hydrogen bond</text></g>
    </Svg>
  ),
  levels: () => (
    <Svg h={250} label="Primary, secondary, tertiary and quaternary structure side by side">
      {['Primary', 'Secondary', 'Tertiary', 'Quaternary'].map((t, i) => (
        <g key={t}><rect x={10 + i * 118} y="20" width="106" height="130" rx="10" className="f-soft" />
          <text className="t-b" x={63 + i * 118} y="176" textAnchor="middle">{t}</text></g>
      ))}
      {[0, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={26 + i * 15} cy="85" r="8" className="f-ev" stroke={bond} strokeWidth="1.500" />)}
      <path className="l" d="M26 85H101" style={{ strokeWidth: 2 }} />
      <path d={helix(140, 70, 2, 62, 14)} stroke={bond} strokeWidth="3.500" fill="none" />
      <path d="M140 116H196L206 124L196 132H140Z" className="f-ev" stroke={bond} strokeWidth="1.500" />
      <path d="M262 112C250 92 262 62 286 62C312 62 324 86 310 102C298 116 272 104 278 88C282 76 300 76 302 88" stroke={bond} strokeWidth="3.500" fill="none" strokeLinecap="round" />
      <g stroke={bond} strokeWidth="2.500" fill="none">
        <path d="M382 100C370 84 382 60 402 62C420 64 428 82 416 94C406 104 388 96 392 84" /><path d="M408 132C396 116 408 92 428 94C446 96 454 114 442 126C432 136 414 128 418 116" transform="translate(-14 -6)" />
      </g>
      <Lines x={240} y={212} t={['Sequence → local folds → one whole chain → several chains together']} c="t-s" anchor="middle" />
    </Svg>
  ),
  pocket: () => (
    <Svg h={270} label="A shallow binding pocket framed by a loop, a helix and a second loop">
      <path d="M26 212V124C26 110 44 104 62 106C96 110 118 104 140 102C164 100 174 118 186 134C202 156 220 164 240 164C260 164 278 156 294 134C306 118 316 100 340 102C362 104 384 110 418 106C436 104 454 110 454 124V212Z" className="f-soft" stroke="var(--ev)" strokeWidth="2.500" />
      <path d="M186 134C202 156 220 164 240 164C260 164 278 156 294 134" stroke="var(--ev)" strokeWidth="6" fill="none" strokeLinecap="round" />
      <ellipse cx="240" cy="136" rx="34" ry="18" fill="#e4b23c" stroke="#a97c1c" strokeWidth="2" />
      <text className="t-s" x="240" y="141" textAnchor="middle">ligand</text>
      {[[212, 158], [240, 162], [268, 158]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill="#c0392b" />)}
      {[[214, 151], [240, 155], [266, 151]].map(([x, y], i) => <path key={i} className="l-d" d={`M${x} ${y}L${x + (i === 0 ? 8 : i === 2 ? -8 : 0)} ${y - 9}`} stroke="#c0392b" strokeWidth="2" />)}
      <text x="56" y="80">loop on the rim</text><path className="l-m" d="M96 86L140 100" />
      <text x="240" y="196" textAnchor="middle">short helix at the base</text><path className="l-m" d="M240 186V172" />
      <text x="430" y="80" textAnchor="end">second loop</text><path className="l-m" d="M396 86L352 100" />
      <text className="t-s" x="330" y="146">conserved residues</text><path className="l-m" d="M326 142L282 152" />
      <Lines x={240} y={232} t={['Shape, charge and hydrogen bonds all have to match.', 'Read the real residue numbers off the structure file.']} c="t-s" anchor="middle" />
    </Svg>
  ),
};

export default drawings;
