import { Lines, Svg } from '../kit';
import type { DiagramSet } from './index';

const rows = ['BRIN', 'GTHE', 'SPAR', 'EBAT', 'TERY'], order = [4, 1, 3, 2];

const drawings: DiagramSet = {
  bacon: () => (
    <Svg h={230} label="Fifteen filled and open circles are read as A and B, grouped by five, and give the word LAB">
      {['ABABA', 'AAAAA', 'AAAAB'].map((g, i) => {
        const x0 = 28 + i * 148;
        return (
          <g key={g + i}>
            <rect x={x0 - 12} y="20" width="136" height="188" rx="12" className="f-gray" />
            {[...g].map((c, j) => (
              <g key={j}>
                <circle cx={x0 + 6 + j * 25} cy="50" r="9" className={c === 'B' ? 'f-ink' : ''} fill={c === 'B' ? undefined : 'none'} stroke="currentColor" strokeWidth="2" />
                <text x={x0 + 6 + j * 25} y="98" textAnchor="middle" className="t-b">{c}</text>
              </g>
            ))}
            <text className="t-s t-m" x={x0 + 56} y="136" textAnchor="middle">{['01010 = 10', '00000 = 0', '00001 = 1'][i]}</text>
            <text x={x0 + 56} y="186" textAnchor="middle" className="t-b" style={{ fontSize: 30 }}>{'LAB'[i]}</text>
          </g>
        );
      })}
    </Svg>
  ),
  fracmorse: () => (
    <Svg h={214} label="LIFT OFF in Morse with separators, cut into groups of three, each group swapped for a cipher letter">
      {['.-.', '.x.', '.x.', '.-.', 'x-x', 'x--', '-x.', '.-.', 'x..', '-.x'].map((g, i) => {
        const x = 16 + i * 45;
        return (
          <g key={i}>
            <rect x={x} y="40" width="39" height="96" rx="9" className="f-soft" />
            {[...g].map((c, j) => c === '.'
              ? <circle key={j} cx={x + 19.5} cy={60 + j * 28} r="4.500" className="f-ink" />
              : c === '-'
                ? <path key={j} d={`M${x + 10} ${60 + j * 28}H${x + 29}`} className="l" style={{ strokeWidth: 4 }} />
                : <text key={j} x={x + 19.5} y={65 + j * 28} textAnchor="middle" className="t-s t-m">x</text>)}
            <text x={x + 19.5} y="166" textAnchor="middle" className="t-b" style={{ fontSize: 19 }}>{'NBBNXWMNRH'[i]}</text>
          </g>
        );
      })}
      <text className="t-s" x="16" y="24">Read down each column, then go on to the next one.</text>
      <text className="t-s t-m" x="240" y="198" textAnchor="middle">Each column of three is one group and becomes one cipher letter.</text>
    </Svg>
  ),
  columnar: () => (
    <Svg h={262} label="BRING THE SPARE BATTERY written in rows of four under the key LAKE, then read down in alphabetical column order">
      {[...'LAKE'].map((k, c) => (
        <g key={c}>
          <rect x={36 + c * 46} y="16" width="42" height="226" rx="9" className={c === 1 ? 'f-mid' : 'f-gray'} />
          <text x={57 + c * 46} y="42" textAnchor="middle" className="t-b">{k}</text>
          <text x={57 + c * 46} y="64" textAnchor="middle" className="t-s t-m">{order[c]}</text>
          {rows.map((r, i) => <text key={i} x={57 + c * 46} y={98 + i * 32} textAnchor="middle" style={{ fontSize: 17 }}>{r[c]}</text>)}
        </g>
      ))}
      <path className="l-m" d="M36 74H220" />
      <Lines x={244} y={40} t={['1  Number the key letters in', '    alphabetical order.']} c="t-s" />
      <Lines x={244} y={92} t={['2  Read column 1 first,', '    top to bottom:']} c="t-s" />
      {[['A', 'RTPBE'], ['E', 'NERTY'], ['K', 'IHAAR'], ['L', 'BGSET']].map(([k, t], i) => (
        <text key={k} x="262" y={140 + i * 28} style={{ fontSize: 16 }}><tspan className="t-b">{k}</tspan><tspan dx="14">{t}</tspan></text>
      ))}
    </Svg>
  ),
};

export default drawings;
