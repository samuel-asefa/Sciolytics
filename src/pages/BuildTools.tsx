import { Link } from 'react-router-dom';
import { Calculator, Medal, Route, Scale } from 'lucide-react';
import { RULE_EVENTS } from '../lib/ruleEvents';
import { BUILD_TOOLS, scoreText } from '../lib/buildTools/tools';
import { better, totalOf } from '../lib/buildTools/run';
import { useAllRuns } from '../lib/buildTools/store';
import { useRulesDivision } from '../lib/useRulesDivision';
import { PageHead } from '../components/PageHead';
import EventCard from '../components/EventCard';
import './BuildTools.css';

const STEPS = [
  { title: 'Score a run', text: 'Type in what happened and see the score, worked out part by part from the 2027 rules.' },
  { title: 'Log your practice', text: 'Every run you save goes into a chart and a table you can print or download.' },
  { title: 'See what you’d get', text: 'After three runs you get a likely score for the day, and where your points are going.' },
];

export default function BuildTools() {
  const [division, setDivision] = useRulesDivision();
  const { runs } = useAllRuns();
  const events = RULE_EVENTS.filter(e => BUILD_TOOLS[e.wikiId] && e.divisions.includes(division));

  return (
    <div className="ui-page bt-home">
      <PageHead icon={Calculator} title="Build tools" actions={(
        <div className="ui-segment" role="group" aria-label="Division">
          {(['B', 'C'] as const).map(d => <button key={d} className={division === d ? 'is-active' : ''} aria-pressed={division === d} onClick={() => setDivision(d)} title={d === 'B' ? 'Middle school' : 'High school'}>Division {d}</button>)}
        </div>
      )}>
        Score your runs with the 2027 rules, keep a practice log and see what you’d likely get on tournament day.
      </PageHead>

      <div className="ev-grid bt-grid-cards">
        {events.map(e => {
          const tool = BUILD_TOOLS[e.wikiId];
          const mine = (runs[e.wikiId] ?? []).filter(r => r.d === division);
          const best = mine.map(r => totalOf(tool, r)).filter(Number.isFinite).reduce<number | null>((b, x) => (b === null || better(tool, x, b) ? x : b), null);
          return (
            <EventCard
              key={e.wikiId}
              event={e}
              to={`/build/${e.wikiId}`}
              meta={mine.length
                ? <><span className="bt-card-line">{mine.length} logged</span>{best !== null && <span className="bt-card-line"><Medal size={14} /> Best {scoreText(tool, best)}</span>}</>
                : <span className="bt-card-line">{tool.better === 'high' ? 'High score wins' : 'Low score wins'}</span>}
              action={mine.length ? 'Open' : 'Score a run'}
              extra={tool.planner && <span className="bt-card-tag"><Route size={14} /> Track</span>}
            />
          );
        })}
      </div>

      <ol className="bt-steps">
        {STEPS.map(s => <li key={s.title}><b>{s.title}</b>{s.text}</li>)}
      </ol>
      <p className="bt-source"><Scale size={16} /> <span>Scores follow our summary of the 2027 rules, including the examples in the manual. The event supervisor’s score is the one that counts. <Link to="/rules">Read the rules</Link></span></p>
    </div>
  );
}
