import { Arrow, Lines, Svg } from '../kit';
import type { DiagramSet } from './index';

const ten = '#2f7d4f', comp = '#c0392b';

const drawings: DiagramSet = {
  forces: () => (
    <Svg h={286} label="A boomilever on a wall: the top member runs from the bolt to the load in tension, and the lower member pushes on the wall in compression">
      <rect x="40" y="24" width="24" height="220" className="f-gray" stroke="currentColor" strokeWidth="1.5" />
      {[40, 76, 112, 148, 184, 220].map(y => <path key={y} className="l-m" d={`M24 ${y}L40 ${y - 12}`} />)}
      <path d="M70 74L380 66" stroke={ten} strokeWidth="5" strokeLinecap="round" />
      <path d="M68 210L380 74" stroke={comp} strokeWidth="8" strokeLinecap="round" />
      {[[146, 72, 176], [224, 70, 142], [302, 68, 108]].map(([x, a, b]) => <path key={x} className="l" d={`M${x} ${a}V${b}`} style={{ strokeWidth: 2 }} />)}
      <path className="l" d="M52 74H78" style={{ strokeWidth: 5 }} />
      <rect x="368" y="56" width="28" height="18" rx="3" className="f-ev" />
      <Arrow x1={382} y1={82} x2={382} y2={150} c={comp} />
      <text x="382" y="170" textAnchor="middle">Load</text>
      <text x="224" y="56" fill={ten} textAnchor="middle">Tension: pulled apart</text>
      <text x="236" y="196" fill={comp}>Compression: may buckle</text>
      <text className="t-s" x="84" y="42">bolt</text><path className="l-m" d="M82 46L70 66" />
      <text className="t-s" x="160" y="232">lacing shortens the free length</text><path className="l-m" d="M180 220L149 174" />
      <Arrow x1={14} y1={74} x2={14} y2={210} c="l-m" both />
      <text className="t-s" x="4" y="230">h</text>
      <Arrow x1={64} y1={262} x2={382} y2={262} c="l-m" both />
      <text className="t-s" x="223" y="280" textAnchor="middle">L, 40 to 45 cm</text>
    </Svg>
  ),
  buckle: () => (
    <Svg h={266} label="A long column buckles at a quarter of the load that the same column braced in the middle can take">
      {[[90, 'Free length L', '5 N'], [250, 'Braced in the middle', '20 N']].map(([x, t, p], i) => (
        <g key={String(t)}>
          <path className="l" d={`M${+x - 34} 46H${+x + 34}M${+x - 34} 186H${+x + 34}`} style={{ strokeWidth: 3 }} />
          {i === 0
            ? <path d={`M${x} 46C${+x + 42} 86 ${+x + 42} 146 ${x} 186`} stroke={comp} strokeWidth="6" fill="none" />
            : <><path d={`M${x} 46C${+x + 22} 66 ${+x + 22} 96 ${x} 116C${+x - 22} 136 ${+x - 22} 166 ${x} 186`} stroke={comp} strokeWidth="6" fill="none" /><path className="l" d={`M${+x - 26} 116H${+x + 26}`} style={{ strokeWidth: 4 }} /></>}
          <Arrow x1={+x} y1={18} x2={+x} y2={42} c={comp} size={8} /><Arrow x1={+x} y1={214} x2={+x} y2={190} c={comp} size={8} />
          <text className="t-s" x={+x} y="236" textAnchor="middle">{t}</text><text className="t-b" x={+x} y="258" textAnchor="middle">{p}</text>
        </g>
      ))}
      <Lines x={464} y={96} t={['Buckling load goes with', '1 ÷ length squared.', 'Half the free length,', 'four times the load, for', 'almost no extra mass.']} c="t-s" anchor="end" />
    </Svg>
  ),
};

export default drawings;
