import { Arrow, Lines, Svg } from '../kit';
import type { DiagramSet } from './index';

const blue = '#3b7dd8';

const drawings: DiagramSet = {
  coins: () => (
    <Svg h={266} label="A sloped rail with a gap sorts coins by diameter: dime and nickel fall through, a quarter rolls on">
      <path className="l" d="M36 84L436 124" style={{ strokeWidth: 3 }} />
      <path className="l" d="M36 36L170 49M304 63L436 76" style={{ strokeWidth: 5 }} />
      <path className="l" d="M36 84L170 97M304 111L436 124" style={{ strokeWidth: 5 }} /><path d="M172 97L302 110" stroke="var(--bg-white)" strokeWidth="7" />
      <circle cx="78" cy="62" r="22" className="f-gray l" /><text className="t-s" x="78" y="66" textAnchor="middle">25¢</text>
      <circle cx="372" cy="92" r="22" className="f-gray l" /><text className="t-s" x="372" y="96" textAnchor="middle">25¢</text>
      <Arrow x1={398} y1={94} x2={446} y2={99} c="l-ev" />
      <circle cx="208" cy="152" r="19" className="f-gray l" /><text className="t-s" x="208" y="156" textAnchor="middle">5¢</text>
      <circle cx="262" cy="166" r="16" className="f-gray l" /><text className="t-s" x="262" y="170" textAnchor="middle">10¢</text>
      <Arrow x1={208} y1={176} x2={208} y2={206} c="l" /><Arrow x1={262} y1={186} x2={262} y2={206} c="l" />
      <path className="l" d="M176 212V226H298V212" /><text className="t-s" x="237" y="246" textAnchor="middle">tray: nothing starts</text>
      <text className="t-s" x="237" y="40" textAnchor="middle">window in the back wall,</text><text className="t-s" x="237" y="56" textAnchor="middle">about 22 mm tall</text>
      <Lines x={336} y={156} t={['A quarter is too tall to', 'fall out, so it rolls on', 'and starts the machine.']} c="t-s" />
      <Lines x={20} y={146} t={['Lean the rail back', 'a little so coins', 'rest on the wall.']} c="t-s t-m" />
    </Svg>
  ),
  levers: () => (
    <Svg h={330} label="The three classes of lever with fulcrum, load and effort in different places">
      {[
        { n: 'First class', m: 'Fulcrum in the middle', f: 230, l: 90, e: 370, up: false },
        { n: 'Second class', m: 'Load in the middle', f: 90, l: 190, e: 370, up: true },
        { n: 'Third class', m: 'Effort in the middle', f: 90, l: 370, e: 210, up: true },
      ].map((v, i) => {
        const y = 66 + i * 108;
        return (
          <g key={v.n}>
            <path className="l" d={`M74 ${y}H386`} style={{ strokeWidth: 6 }} />
            <path d={`M${v.f} ${y + 4}L${v.f - 15} ${y + 30}H${v.f + 15}Z`} className="f-ev" />
            <rect x={v.l - 17} y={y - 33} width="34" height="29" rx="4" className="f-mid l" /><text className="t-s" x={v.l} y={y - 14} textAnchor="middle">load</text>
            <Arrow x1={v.e} y1={v.up ? y + 40 : y - 44} x2={v.e} y2={v.up ? y + 7 : y - 7} c="#c0392b" /><text className="t-s" x={v.e + 10} y={v.up ? y + 34 : y - 26} fill="#c0392b">effort</text>
            <text className="t-b" x="404" y={y - 4}>{v.n.split(' ')[0]}</text><text className="t-s t-m" x="404" y={y + 13}>class</text>
            <text className="t-s t-m" x={v.f + 24} y={y + 26}>{i === 0 ? 'fulcrum' : ''}</text>
          </g>
        );
      })}
    </Svg>
  ),
  water: () => (
    <Svg h={276} label="A water timer: a tank drips into a cup on one end of a balance, which tips when the cup is heavy enough">
      <rect x="70" y="24" width="120" height="66" className="l" /><rect x="71" y="44" width="118" height="45" fill={blue} opacity=".55" />
      <path className="l" d="M126 90V102M134 90V102" />
      {[112, 128, 144].map(y => <path key={y} d={`M130 ${y - 6}C134 ${y} 135 ${y + 3} 130 ${y + 5}C125 ${y + 3} 126 ${y} 130 ${y - 6}Z`} fill={blue} />)}
      <path className="l" d="M108 156V192H152V156" /><rect x="109" y="174" width="42" height="17" fill={blue} opacity=".55" />
      <path className="l" d="M116 196H372" style={{ strokeWidth: 6 }} /><path d="M244 200L228 236H260Z" className="f-ev" />
      <rect x="334" y="164" width="34" height="29" rx="4" className="f-gray l" />
      <path className="l-m" d="M40 238H440" />
      <Arrow x1={96} y1={206} x2={96} y2={232} c="l" size={8} /><Arrow x1={390} y1={190} x2={390} y2={164} c="l-ev" size={8} />
      <text className="t-s" x="206" y="50">wide, shallow tank: the flow</text><text className="t-s" x="206" y="67">slows down less as it empties</text>
      <text className="t-s" x="168" y="138">steady drip</text>
      <text className="t-s" x="351" y="152" textAnchor="middle">counterweight</text>
      <Lines x={400} y={174} t={['lifts and', 'starts the', 'next step']} c="t-s" />
      <text className="t-s t-m" x="240" y="264" textAnchor="middle">Change the time by changing how much water you start with.</text>
    </Svg>
  ),
};

export default drawings;
