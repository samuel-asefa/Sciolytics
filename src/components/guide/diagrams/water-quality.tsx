import { Arrow, Lines, Svg } from '../kit';
import type { DiagramSet } from './index';

const sea = ['#8fd0ea', '#4fa3cf', '#2b6ea6', '#1c4a7c', '#10294d'];
const steps = [['Nutrients', 'wash in'], ['Algae', 'bloom'], ['Light is', 'blocked'], ['Algae and', 'plants die'], ['Bacteria', 'decay them'], ['Oxygen', 'runs out']];

const drawings: DiagramSet = {
  zones: () => (
    <Svg h={330} label="Ocean depth zones from the sunlit surface to deep trenches">
      {[[30, 44], [74, 56], [130, 80], [210, 50], [260, 50]].map(([y, h], i) => <rect key={y} x="150" y={y} width="314" height={h} fill={sea[i]} />)}
      <path d="M150 30L176 40L206 66C222 90 232 150 250 200C262 232 300 256 360 256L384 306L406 256H464V310H150Z" fill="#a98b62" />
      <g><text x="16" y="56">Epipelagic</text><text x="16" y="106">Mesopelagic</text><text x="16" y="174">Bathypelagic</text><text x="16" y="240">Abyssopelagic</text><text x="16" y="290">Hadal</text></g>
      <g className="t-s"><text className="t-s t-d" x="456" y="68" textAnchor="end">200 m</text><text className="t-s t-w" x="456" y="124" textAnchor="end">1,000 m</text><text className="t-s t-w" x="456" y="204" textAnchor="end">4,000 m</text></g>
      <text className="t-d" x="300" y="54">Sunlight</text><text className="t-w" x="300" y="106">Twilight</text><text className="t-w" x="300" y="174">Dark</text>
      <text className="t-d t-s" x="160" y="290">Shelf, slope, rise and plain</text>
      <text className="t-s" x="384" y="326" textAnchor="middle">Trench</text>
    </Svg>
  ),
  estuary: () => (
    <Svg h={290} label="Salt wedge estuary compared with a well mixed estuary">
      <text className="t-b" x="16" y="22">Salt wedge: strong river, weak tide</text>
      <path d="M16 44H464V130H16Z" fill="#9ed6c4" /><path d="M464 66C330 72 200 100 120 130H464Z" fill="#2b6ea6" />
      <Arrow x1={40} y1={62} x2={120} y2={62} c="#1b5e4a" /><text className="t-d" x="130" y="66">River water flows out on top</text>
      <text className="t-w" x="450" y="104" textAnchor="end">Salt water, 35 ppt</text><Arrow x1={300} y1={118} x2={230} y2={118} c="#ffffff" />
      <text className="t-b" x="16" y="166">Well mixed: weak river, strong tide</text>
      <defs><linearGradient id="wq-mix"><stop stopColor="#9ed6c4" /><stop offset="1" stopColor="#2b6ea6" /></linearGradient></defs>
      <rect x="16" y="186" width="448" height="80" fill="url(#wq-mix)" />
      {[110, 200, 290, 380].map(x => <path key={x} d={`M${x} 194V258`} stroke="#fff" strokeWidth="1.5" strokeDasharray="4 4" />)}
      <g textAnchor="middle"><text className="t-d" x="62" y="231">0</text><text className="t-d" x="155" y="231">10</text><text className="t-d" x="245" y="231">18</text><text className="t-w" x="335" y="231">26</text><text className="t-w" x="422" y="231">35 ppt</text></g>
      <text className="t-s" x="16" y="284">Salinity changes from river to sea, but not from top to bottom.</text>
    </Svg>
  ),
  hydrometer: () => (
    <Svg h={270} label="A straw hydrometer sinks deeper in fresh water than in salt water">
      {[[60, 120, 'Fresh water', '#a9dcef', 58], [280, 120, '10% salt', '#5aa9cf', 40]].map(([x, , name, c, d]) => (
        <g key={String(name)}><path d={`M${x} 60V230H${+x + 140}V60`} className="l" /><rect x={+x + 2} y="90" width="136" height="139" fill={String(c)} />
          <g transform={`translate(${+x + 62} ${+d})`}><rect width="16" height="150" rx="3" fill="#fff" stroke="#333" strokeWidth="1.500" /><rect y="120" width="16" height="30" fill="#555" />{[22, 32, 41, 50].map(k => <path key={k} d={`M0 ${k}H9`} stroke="#c0392b" strokeWidth="2" />)}</g>
          <text x={+x + 70} y="254" textAnchor="middle">{name}</text></g>
      ))}
      <Arrow x1={240} y1={90} x2={240} y2={222} both /><Lines x={212} y={30} t={['Denser water', 'holds it higher']} c="t-s" />
      <text className="t-s" x="6" y="197">weight</text><path className="l-m" d="M50 193H120" />
    </Svg>
  ),
  eutrophication: () => (
    <Svg h={200} label="Six steps of eutrophication from nutrients to low oxygen">
      {steps.map(([a, b], i) => {
        const col = i % 3, row = Math.floor(i / 3), x = 16 + col * 156, y = 16 + row * 96;
        return <g key={i}><rect x={x} y={y} width="130" height="66" rx="12" className={i === 5 ? 'f-ev' : 'f-soft'} /><text x={x + 14} y={y + 26} className={i === 5 ? 't-w' : ''}>{i + 1}. {a}</text><text x={x + 32} y={y + 46} className={i === 5 ? 't-w' : ''}>{b}</text>{col < 2 && <Arrow x1={x + 133} y1={y + 33} x2={x + 152} y2={y + 33} />}</g>;
      })}
      <path className="l" d="M394 84V97H80V106M75 100L80 107L85 100" />
    </Svg>
  ),
};

export default drawings;
