import { Arrow, Lines, Svg } from '../kit';
import type { DiagramSet } from './index';

const air = '#7fb2d9';

const drawings: DiagramSet = {
  cushion: () => (
    <Svg h={250} label="Cross-section of a hovercraft: lift fan, plenum, skirt and the escaping air curtain">
      <path className="l" d="M16 212H464" style={{ strokeWidth: 3 }} />
      <rect x="96" y="96" width="290" height="22" rx="5" className="f-mid" stroke="var(--ev)" strokeWidth="2" />
      <path d="M96 118C78 140 74 170 86 196L120 196C112 170 116 142 128 118Z" className="f-soft" stroke="var(--ev)" strokeWidth="2" />
      <path d="M386 118C404 140 408 170 396 196L362 196C370 170 366 142 354 118Z" className="f-soft" stroke="var(--ev)" strokeWidth="2" />
      <rect x="196" y="56" width="90" height="40" rx="6" className="f-gray" stroke="currentColor" strokeWidth="1.500" /><path className="l" d="M206 76H276M216 64L266 88M216 88L266 64" />
      {[[166, 128], [206, 128], [246, 128], [286, 128], [326, 128]].map(([x, y]) => <Arrow key={x} x1={x} y1={y} x2={x} y2={y + 44} c={air} size={7} />)}
      {[[120, 198], [96, 204]].map(([x, y]) => <Arrow key={x} x1={x} y1={y} x2={x - 46} y2={y + 6} c={air} size={7} />)}
      {[[362, 198], [386, 204]].map(([x, y]) => <Arrow key={x} x1={x} y1={y} x2={x + 46} y2={y + 6} c={air} size={7} />)}
      <text x="296" y="48">Lift fan pulls air in</text><path className="l-m" d="M292 50L252 56" />
      <text className="t-d" x="240" y="176" textAnchor="middle">Plenum: pressure builds</text>
      <text x="16" y="86">Skirt</text><path className="l-m" d="M48 90L92 150" />
      <Lines x={464} y={146} t={['Air escapes as a thin', 'curtain, so friction', 'nearly disappears']} c="t-s" anchor="end" />
      <text className="t-s" x="16" y="240">The gap is a few millimeters, drawn much larger here.</text>
    </Svg>
  ),
  forces: () => (
    <Svg h={250} label="Lift, weight, thrust and drag acting on a hovercraft">
      <path className="l" d="M16 206H464" style={{ strokeWidth: 3 }} />
      <path d="M150 112H330L352 150H128Z" className="f-mid" stroke="var(--ev)" strokeWidth="2" />
      <rect x="128" y="150" width="224" height="26" rx="10" className="f-soft" stroke="var(--ev)" strokeWidth="2" />
      <rect x="196" y="78" width="70" height="34" rx="5" className="f-gray" stroke="currentColor" strokeWidth="1.500" /><path className="l" d="M204 95H258M206 84L250 106M206 106L250 84" />
      <rect x="330" y="104" width="26" height="54" rx="5" className="f-gray" stroke="currentColor" strokeWidth="1.500" />
      <Arrow x1={240} y1={150} x2={240} y2={62} c="#3a8f4d" /><Arrow x1={240} y1={150} x2={240} y2={238} c="#c0392b" />
      <Arrow x1={330} y1={132} x2={210} y2={132} c="#3f8fd0" /><Arrow x1={110} y1={132} x2={60} y2={132} c="#e0a63a" />
      <text x="250" y="66" fill="#3a8f4d">Lift from cushion pressure</text><text x="250" y="232" fill="#c0392b">Weight</text>
      <text x="196" y="116" fill="#3f8fd0">Thrust</text><text x="60" y="118" fill="#e0a63a">Drag</text>
      <Lines x={240} y={32} t={['Lift balances weight. What is left of thrust', 'after drag is what accelerates the craft.']} c="t-s" anchor="middle" />
    </Svg>
  ),
};

export default drawings;
