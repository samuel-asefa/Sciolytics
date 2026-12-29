import { ArrowDown, ArrowUp, Info } from 'lucide-react';
import type { BuildTool, Score } from '../../lib/buildTools/types';
import type { Gain } from '../../lib/buildTools/run';
import { scoreText, tidy } from '../../lib/buildTools/tools';

/** The score with its working, and what small changes would do to it */
export default function ScoreCard({ tool, score, title, wait, gains, best, children }: {
  tool: BuildTool; score: Score | null; title: string; wait?: string; gains: Gain[]; best: number | null; children?: React.ReactNode;
}) {
  const diff = score && best !== null ? (tool.better === 'high' ? 1 : -1) * (score.total - best) : null;
  const most = Math.max(...gains.map(g => g.gain), 0);
  return (
    <aside className="panel bt-score" aria-label="Score">
      <div className="bt-score-top">
        <span className="bt-score-title">{title}</span>
        <span className="ui-chip">{tool.better === 'high' ? <ArrowUp size={13} /> : <ArrowDown size={13} />} {tool.better === 'high' ? 'High' : 'Low'} wins</span>
      </div>
      <p className="bt-total" role="status">{score ? <>{scoreText(tool, score.total)} <small>{tool.unit}</small></> : <span className="bt-wait">{wait}</span>}</p>
      {diff !== null && (
        <p className="bt-versus">{Math.abs(diff) < 0.5 * 10 ** -tool.digits ? 'Matches your best' : diff > 0 ? <b>{scoreText(tool, diff)} better than your best</b> : `${scoreText(tool, -diff)} behind your best`}</p>
      )}
      {score && (
        <ul className="bt-parts">
          {score.parts.map(p => (
            <li key={p.id}>
              <span className="bt-part-name">{p.label}{p.how && <span>{p.how}</span>}</span>
              <b className="ui-tnum">{tidy(p.value)}{p.max !== undefined && <small> of {tidy(p.max, 1)}</small>}</b>
              {p.max !== undefined && p.max > 0 && <i aria-hidden="true"><i style={{ width: `${Math.max(0, Math.min(100, (p.value / p.max) * 100))}%` }} /></i>}
            </li>
          ))}
        </ul>
      )}
      {score?.notes.map(n => <p key={n} className="bt-note"><Info size={16} /> {n}</p>)}
      {children}
      {gains.length > 0 && (
        <div className="bt-gains">
          <h3>What small changes are worth</h3>
          <ul>
            {gains.map(g => (
              <li key={g.label} style={{ ['--w' as string]: `${(g.gain / most) * 100}%` }}>
                <span>{g.label}</span><b className="ui-tnum">{tool.better === 'high' ? '+' : '−'}{tidy(g.gain, g.gain >= 100 ? 0 : g.gain >= 10 ? 1 : 2)}</b>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
