import { useEffect, useRef, useState } from 'react';
import { scoreText } from '../../lib/buildTools/tools';
import type { BuildTool, Run } from '../../lib/buildTools/types';

export interface Point { run: Run; total: number; /** Didn't finish an event where low wins, so its score is off the chart */ failed: boolean }

const H = 230;
const PAD = { top: 18, right: 14, bottom: 28, left: 46 };
/** Most runs drawn at once */
const MOST = 40;

/** Round steps for the axis: 1, 2 or 5 times a power of ten */
function ticks(lo: number, hi: number, about = 4): number[] {
  const raw = (hi - lo) / about;
  const p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map(k => k * p).find(s => s >= raw)!;
  const out: number[] = [];
  for (let x = Math.ceil(lo / step - 1e-9) * step; x <= hi + step * 1e-9; x += step) out.push(Math.round(x / step) * step);
  return out;
}

/** Every logged run in order. One series, so the title names it and there's no legend. */
export default function RunChart({ tool, points, goal }: { tool: BuildTool; points: Point[]; goal: number | null }) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(640);
  const [at, setAt] = useState<number | null>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const shown = points.slice(-MOST);
  const skipped = points.length - shown.length;
  const scores = shown.filter(p => !p.failed).map(p => p.total);
  const all = [...scores, ...(goal !== null ? [goal] : [])];
  let lo = Math.min(...all), hi = Math.max(...all);
  if (!all.length) { lo = 0; hi = 1; }
  const room = Math.max((hi - lo) * 0.14, Math.abs(hi) * 0.02, 0.5);
  lo = lo >= 0 ? Math.max(0, lo - room) : lo - room;
  hi += room;
  const x = (i: number) => (shown.length === 1 ? (PAD.left + w - PAD.right) / 2 : PAD.left + 8 + (i / (shown.length - 1)) * (w - PAD.left - PAD.right - 16));
  const y = (v: number) => PAD.top + (1 - (v - lo) / (hi - lo)) * (H - PAD.top - PAD.bottom);
  // Failed runs sit on the losing edge of the chart
  const yOf = (p: Point) => (p.failed ? PAD.top - 4 : y(p.total));
  const line = shown.map((p, i) => ({ p, i })).filter(o => !o.p.failed).map((o, k) => `${k ? 'L' : 'M'}${x(o.i).toFixed(1)} ${y(o.p.total).toFixed(1)}`).join('');
  const every = Math.max(1, Math.ceil(shown.length / Math.max(3, Math.floor(w / 70))));
  const near = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    const px = clientX - r.left;
    let best = 0;
    shown.forEach((_, i) => { if (Math.abs(x(i) - px) < Math.abs(x(best) - px)) best = i; });
    setAt(best);
  };
  const p = at !== null ? shown[at] : undefined;
  const bestIndex = shown.reduce((b, q, i) => (!q.failed && (b < 0 || (tool.better === 'high' ? q.total > shown[b].total : q.total < shown[b].total)) ? i : b), -1);

  return (
    <div
      className="bt-chart" ref={box} role="group" tabIndex={0}
      aria-label={`Score by ${tool.noun}, ${shown.length} shown. ${tool.better === 'high' ? 'Higher' : 'Lower'} is better. Arrow keys step through them. The table below lists every one.`}
      onPointerMove={e => near(e.clientX)} onPointerDown={e => near(e.clientX)} onPointerLeave={() => setAt(null)} onBlur={() => setAt(null)}
      onKeyDown={e => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        setAt(i => Math.max(0, Math.min(shown.length - 1, (i ?? (e.key === 'ArrowRight' ? -1 : shown.length)) + (e.key === 'ArrowRight' ? 1 : -1))));
      }}
    >
      <svg width={w} height={H} aria-hidden="true">
        {ticks(lo, hi).map(t => (
          <g key={t}>
            <line className="bt-grid" x1={PAD.left} x2={w - PAD.right} y1={y(t)} y2={y(t)} />
            <text className="bt-axis" x={PAD.left - 10} y={y(t) + 4} textAnchor="end">{Number(t.toFixed(4)).toLocaleString('en-US')}</text>
          </g>
        ))}
        {shown.map((q, i) => (i % every === 0 || i === shown.length - 1) && (i === shown.length - 1 || shown.length - 1 - i >= every * 0.7) && (
          <text key={q.run.id} className="bt-axis" x={x(i)} y={H - 8} textAnchor="middle">{skipped + i + 1}</text>
        ))}
        {goal !== null && (
          <g>
            <line className="bt-goal" x1={PAD.left} x2={w - PAD.right} y1={y(goal)} y2={y(goal)} />
            <text className="bt-goal-text" x={w - PAD.right} y={y(goal) - 6} textAnchor="end">Goal {scoreText(tool, goal)}</text>
          </g>
        )}
        {p && <line className="bt-cross" x1={x(at!)} x2={x(at!)} y1={PAD.top} y2={H - PAD.bottom} />}
        <path className="bt-line" d={line} />
        {shown.map((q, i) => (q.failed
          ? <path key={q.run.id} className="bt-fail" d={`M${x(i) - 4} ${yOf(q) - 4}l8 8m0 -8l-8 8`} />
          : <circle key={q.run.id} className={`bt-dot${i === at ? ' is-on' : ''}`} cx={x(i)} cy={yOf(q)} r={i === at ? 6 : shown.length > 24 ? 3.5 : 4.5} />))}
        {bestIndex >= 0 && at === null && shown.length > 1 && (
          <text className="bt-best" x={Math.max(PAD.left + 16, Math.min(w - PAD.right - 16, x(bestIndex)))} y={y(shown[bestIndex].total) + (tool.better === 'high' ? -11 : 21)} textAnchor="middle">{scoreText(tool, shown[bestIndex].total)}</text>
        )}
      </svg>
      {p && (
        <div className="bt-tip" style={{ left: Math.max(84, Math.min(w - 84, x(at!))), top: Math.max(4, yOf(p) - 12) }} role="status">
          <b className="ui-tnum">{p.failed ? 'Failed run' : scoreText(tool, p.total)}</b>
          <span>{tool.noun[0].toUpperCase() + tool.noun.slice(1)} {skipped + at! + 1}, {new Date(p.run.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          {(p.run.build || p.run.note) && <span>{[p.run.build, p.run.note].filter(Boolean).join(', ')}</span>}
        </div>
      )}
    </div>
  );
}
