import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowUpDown, BookOpenCheck, Box, Calculator, Clock, ExternalLink, Glasses, Lock, Scale, Search, Users,
} from 'lucide-react';
import { loadAllRules, loadRules } from '../data/rules';
import { RULE_FACTS } from '../data/rules/facts';
import { RULE_EVENTS, ruleEvent, type RuleEvent } from '../lib/ruleEvents';
import { linesFor, pageOf, refFor, type RuleLine, type RuleSheet } from '../lib/rulesFormat';
import { CORRECTIONS_URL, TRIALS_URL } from '../lib/rulesManual';
import { useRulesDivision } from '../lib/useRulesDivision';
import type { Division } from '../lib/events';
import { PageHead } from '../components/PageHead';
import EventCard from '../components/EventCard';
import Bunsen from '../components/Bunsen';
import { ManualLinks, RuleRef, RuleTags, RuleText } from '../components/rules/RuleText';
import './Wiki.css';
import './Rules.css';

const VIEWS = [
  { id: 'events', label: 'Events' },
  { id: 'compare', label: 'Compare' },
  { id: 'general', label: 'General rules' },
  { id: 'gear', label: 'Calculators and goggles' },
] as const;
type View = typeof VIEWS[number]['id'];

const has = (v?: string) => !!v && !/^(none|no\b)/i.test(v);
const minutes = (v?: string) => Number(/\d+/.exec(v ?? '')?.[0] ?? 0);

export default function Rules() {
  const [params, setParams] = useSearchParams();
  const view = VIEWS.find(v => v.id === params.get('view'))?.id ?? 'events';
  const [division, setDivision] = useRulesDivision();
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const setView = (v: View) => setParams(v === 'events' ? {} : { view: v }, { replace: true });
  const events = RULE_EVENTS.filter(e => e.divisions.includes(division));

  return (
    <div className="ui-page rl-home">
      <PageHead icon={Scale} title="2027 rules">
        Every event’s rules in plain words. Each point keeps its rule number, so you can check it in the official manual.
      </PageHead>

      <div className="wiki-home-controls">
        <label className="ui-search wiki-home-search">
          <Search size={16} />
          <input className="ui-input" type="search" placeholder="Search every rule" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search every rule" />
        </label>
        <div className="ui-segment" role="group" aria-label="Division">
          {(['B', 'C'] as const).map(d => (
            <button key={d} className={division === d ? 'is-active' : ''} aria-pressed={division === d} onClick={() => setDivision(d)} title={d === 'B' ? 'Middle school' : 'High school'}>Division {d}</button>
          ))}
        </div>
        {!q && (
          <div className="wiki-home-filters">
            {VIEWS.map(v => (
              <button key={v.id} className={`ui-chip${view === v.id ? ' is-active' : ''}`} aria-pressed={view === v.id} onClick={() => setView(v.id)}>{v.label}</button>
            ))}
          </div>
        )}
      </div>

      {q ? <Results q={q} division={division} /> : (
        <>
          {view === 'events' && (
            <div className="ev-grid">
              {events.map(e => {
                const f = RULE_FACTS[e.wikiId];
                return (
                  <EventCard
                    key={e.wikiId}
                    event={e}
                    to={`/rules/${e.wikiId}`}
                    meta={<><span className="wiki-card-div"><Users size={14} /> Team of {f.facts[division]?.team}</span><span className="wiki-card-div"><Clock size={14} /> {f.facts[division]?.time}</span></>}
                    action="Open"
                    extra={f.model ? <span className="rl-3d"><Box size={14} /> 3D</span> : undefined}
                  />
                );
              })}
            </div>
          )}
          {view === 'compare' && <Compare events={events} division={division} />}
          {view === 'general' && <General division={division} />}
          {view === 'gear' && <Gear events={events} division={division} />}
        </>
      )}

      <section className="rl-source" aria-labelledby="rl-source-title">
        <div>
          <h2 id="rl-source-title">The official manual always wins</h2>
          <p>
            These sheets are our own summaries, written to help you prepare. Sciolytics isn’t run or endorsed by Science Olympiad, Inc.
            Its manual can’t be posted on other websites, so we link to it instead. Rules can also change during the season, so check for corrections the week you compete.
          </p>
          <p className="rl-source-more">
            <a href={CORRECTIONS_URL} target="_blank" rel="noreferrer">Rule corrections <ExternalLink size={13} /></a>
            <a href={TRIALS_URL} target="_blank" rel="noreferrer">Trial events <ExternalLink size={13} /></a>
          </p>
        </div>
        <ManualLinks division={division} />
      </section>
    </div>
  );
}

// ─── Search ───────────────────────────────────────────────────────────────────

const MAX_LINES = 5;

function Results({ q, division }: { q: string; division: Division }) {
  const [sheets, setSheets] = useState<RuleSheet[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState<string[]>([]);
  useEffect(() => {
    let alive = true;
    loadAllRules().then(s => { if (alive) setSheets(s); }).catch(err => { console.error(err); if (alive) setFailed(true); });
    return () => { alive = false; };
  }, []);
  useEffect(() => { setOpen([]); }, [q, division]);

  const words = useMemo(() => q.split(/\s+/).filter(Boolean), [q]);
  const found = useMemo(() => {
    if (!sheets) return [];
    return sheets.filter(s => s.divisions.includes(division)).map(sheet => {
      const name = sheet.id === 'general' ? 'General rules' : ruleEvent(sheet.id)?.name ?? sheet.id;
      const inName = words.filter(w => name.toLowerCase().includes(w));
      const rest = words.filter(w => !inName.includes(w));
      const lines: { line: RuleLine; section: string }[] = [];
      for (const s of sheet.sections) {
        for (const line of linesFor(s, division, 'N')) {
          const hay = `${s.title} ${line.label ?? ''} ${line.text} ${refFor(line.ref, division) ?? ''}`.toLowerCase();
          if (rest.length ? rest.every(w => hay.includes(w)) : false) lines.push({ line, section: s.title });
        }
      }
      return { sheet, name, lines, named: rest.length === 0 };
    }).filter(r => r.named || r.lines.length)
      .sort((a, b) => Number(b.named) - Number(a.named) || b.lines.length - a.lines.length);
  }, [sheets, words, division]);

  if (failed) return <div className="ui-empty"><p>The rules didn’t load. Check your connection, then try again.</p></div>;
  if (!sheets) return <div className="rl-results" aria-busy="true"><div className="ui-skeleton rl-skeleton" /><div className="ui-skeleton rl-skeleton" /></div>;
  if (!found.length) return <div className="ui-empty"><Bunsen size={72} mood="think" /><p>No Division {division} rule mentions “{q}”. Try one word, like “goggles” or “binder”.</p></div>;

  const total = found.reduce((n, r) => n + r.lines.length, 0);
  return (
    <div className="rl-results">
      <p className="rl-count" role="status">{total > 0 ? `${total} ${total === 1 ? 'rule' : 'rules'} in ${found.length} ${found.length === 1 ? 'sheet' : 'sheets'}` : `${found.length} ${found.length === 1 ? 'event' : 'events'}`}</p>
      {found.map(({ sheet, name, lines, named }) => {
        const e = ruleEvent(sheet.id);
        const Icon = e?.icon ?? Scale;
        const all = open.includes(sheet.id);
        return (
          <section key={sheet.id} className="rl-result" style={{ ['--ev' as string]: e?.color ?? 'var(--primary-color)' }}>
            <h2><span className="ev-glyph rl-glyph"><Icon size={17} /></span><Link to={e ? `/rules/${sheet.id}` : '/rules?view=general'}>{name}</Link></h2>
            {named && !lines.length && <p className="ui-muted">{sheet.sum}</p>}
            <ul>
              {(all ? lines : lines.slice(0, MAX_LINES)).map(({ line, section }) => {
                const ref = refFor(line.ref, division);
                return (
                  <li key={section + line.id}>
                    <span className="rl-where">{section}</span>
                    <span>{line.label && <b><RuleText text={line.label} find={words} />: </b>}<RuleText text={line.text} find={words} /> <RuleTags line={line} />{ref && <RuleRef value={ref} division={division} page={pageOf(sheet, division, ref)} />}</span>
                  </li>
                );
              })}
            </ul>
            {!all && lines.length > MAX_LINES && <button className="ui-btn ui-btn-ghost ui-btn-sm" onClick={() => setOpen(o => [...o, sheet.id])}>Show {lines.length - MAX_LINES} more</button>}
          </section>
        );
      })}
    </div>
  );
}

// ─── Compare ──────────────────────────────────────────────────────────────────

const FILTERS: { id: string; label: string; test: (f: NonNullable<ReturnType<typeof factsOf>>) => boolean }[] = [
  { id: 'all', label: 'All events', test: () => true },
  { id: 'notes', label: 'Notes allowed', test: f => has(f.notes) },
  { id: 'calc', label: 'Calculator allowed', test: f => has(f.calc) },
  { id: 'eye', label: 'Needs eye protection', test: f => has(f.eye) },
  { id: 'impound', label: 'Has impound', test: f => has(f.impound) },
];
const factsOf = (e: RuleEvent, d: Division) => RULE_FACTS[e.wikiId].facts[d];

type SortKey = 'name' | 'team' | 'time';

function Compare({ events, division }: { events: RuleEvent[]; division: Division }) {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState<{ key: SortKey; up: boolean }>({ key: 'name', up: true });
  const test = FILTERS.find(f => f.id === filter)!.test;
  const rows = events
    .map(e => ({ e, f: factsOf(e, division)! }))
    .filter(r => test(r.f))
    .sort((a, b) => {
      const by = sort.key === 'team' ? Number(a.f.team) - Number(b.f.team) : sort.key === 'time' ? minutes(a.f.time) - minutes(b.f.time) : 0;
      return (by || a.e.name.localeCompare(b.e.name)) * (sort.up ? 1 : -1);
    });

  const head = (key: SortKey, label: string) => (
    <th aria-sort={sort.key === key ? (sort.up ? 'ascending' : 'descending') : 'none'}>
      <button onClick={() => setSort(s => ({ key, up: s.key === key ? !s.up : true }))}>{label} <ArrowUpDown size={12} className={sort.key === key ? 'is-on' : ''} /></button>
    </th>
  );
  const cell = (v?: string) => (has(v) ? v : <span className="rl-none">{v && !/^(none|no)$/i.test(v) ? v : 'None'}</span>);

  return (
    <>
      <div className="wiki-home-filters rl-filters">
        {FILTERS.map(f => <button key={f.id} className={`ui-chip${filter === f.id ? ' is-active' : ''}`} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>)}
        <span className="rl-count" role="status">{rows.length} {rows.length === 1 ? 'event' : 'events'}</span>
      </div>
      <div className="rl-table-wrap">
        <table className="rl-table">
          <thead><tr>{head('name', 'Event')}{head('team', 'Team')}{head('time', 'Time')}<th>Notes</th><th>Calculator</th><th>Eye protection</th><th>Impound</th></tr></thead>
          <tbody>
            {rows.map(({ e, f }) => (
              <tr key={e.wikiId} style={{ ['--ev' as string]: e.color }}>
                <th scope="row"><Link to={`/rules/${e.wikiId}`}><span className="ev-glyph rl-glyph"><e.icon size={16} /></span>{e.name}</Link></th>
                <td data-label="Team">{f.team}</td>
                <td data-label="Time" className="rl-nowrap">{f.time}</td>
                <td data-label="Notes">{cell(f.notes)}</td>
                <td data-label="Calculator">{has(f.calc) ? `Class ${f.calc}` : <span className="rl-none">None</span>}</td>
                <td data-label="Eye protection">{f.eye ? `Type ${f.eye}` : <span className="rl-none">None</span>}</td>
                <td data-label="Impound">{cell(f.impound)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

// ─── Rules for every event ────────────────────────────────────────────────────

function General({ division }: { division: Division }) {
  const [sheet, setSheet] = useState<RuleSheet | null>(null);
  useEffect(() => { loadRules('general').then(setSheet).catch(console.error); }, []);
  if (!sheet) return <div className="ui-skeleton rl-skeleton" />;
  return (
    <div className="rl-general">
      <p className="rl-general-lead">{sheet.sum}</p>
      <div className="rl-general-grid">
        {sheet.sections.map(s => (
          <section key={s.id} className="panel">
            <h2>{s.title}</h2>
            <ul className="wiki-list rl-list">
              {linesFor(s, division, 'N').map(l => <li key={l.id}><RuleText text={l.text} />{l.ref && <RuleRef value={/^\d/.test(l.ref) ? `General ${l.ref}` : l.ref} division={division} page={pageOf(sheet, division)} />}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

// ─── Calculators and eye protection ───────────────────────────────────────────

const CALCULATORS = [
  { id: 'I', name: 'Four or five function', text: 'Adds, subtracts, multiplies and divides. Some also have a square root key.', like: 'Basic pocket calculators' },
  { id: 'II', name: 'Scientific', text: 'Does logs, trig and powers. It can’t be programmed and doesn’t graph.', like: 'TI-30X, Casio FX-260, Sharp EL-501' },
  { id: 'III', name: 'Graphing or programmable', text: 'A handheld that graphs or stores programs.', like: 'TI-83, TI-84, TI-89, TI-Nspire' },
  { id: 'IV', name: 'An app on a laptop or tablet', text: 'Not allowed anywhere unless the event’s own rules say so.', like: 'Laptop, tablet, phone and watch apps' },
];
const EYEWEAR = [
  { id: 'B', name: 'Impact glasses', mark: 'Z87+', text: 'Glasses or goggles rated for flying parts. The plus sign after Z87 is what shows it.' },
  { id: 'C', name: 'Chemical splash goggles', mark: 'Z87, plus D3 on newer pairs', text: 'Seal all the way around your eyes. If you can see straight through a vent hole, liquid can get in and they don’t count.' },
];

function Gear({ events, division }: { events: RuleEvent[]; division: Division }) {
  const using = (key: 'calc' | 'eye', id: string) => events.filter(e => factsOf(e, division)?.[key] === id);
  const list = (es: RuleEvent[], none: string) => es.length
    ? <div className="rl-uses">{es.map(e => <Link key={e.wikiId} to={`/rules/${e.wikiId}`} className="ui-chip ui-chip-event" style={{ ['--ev' as string]: e.color }}><e.icon size={13} /> {e.name}</Link>)}</div>
    : <p className="rl-none">{none}</p>;
  const page = { B: { calc: 70, eye: 71 }, C: { calc: 74, eye: 75 } }[division];

  return (
    <div className="rl-gear">
      <section>
        <div className="section-head"><h2><Calculator size={20} /> Calculator classes</h2><RuleRef value={`Page ${page.calc}`} division={division} page={page.calc} /></div>
        <p className="rl-general-lead">An event’s rules name the highest class you can bring. Anything lower is always fine.</p>
        <ol className="rl-classes">
          {CALCULATORS.map(c => (
            <li key={c.id}>
              <span className="rl-class">{c.id}</span>
              <div>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <p className="ui-muted">{c.like}</p>
                {list(using('calc', c.id), `No Division ${division} event stops at this class.`)}
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <div className="section-head"><h2><Glasses size={20} /> Eye protection</h2><RuleRef value={`Page ${page.eye}`} division={division} page={page.eye} /></div>
        <p className="rl-general-lead">Every pair has to be marked Z87. Regular glasses don’t count, and neither does a face shield alone. Without the right pair you can’t compete. Splash goggles marked Z87+ work for every event.</p>
        <ol className="rl-classes">
          {EYEWEAR.map(c => (
            <li key={c.id}>
              <span className="rl-class">{c.id}</span>
              <div>
                <h3>{c.name} <span className="rl-mark">{c.mark}</span></h3>
                <p>{c.text}</p>
                {list(using('eye', c.id), 'No event asks for these this season.')}
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="rl-tips">
        <p><Lock size={18} /> <span><b>Impound.</b> You hand your device in before competing and get it back at your time slot. Missing impound costs points.</span></p>
        <p><BookOpenCheck size={18} /> <span><b>Rule numbers.</b> “4.c” is part 4, point c. Quote the number when you ask a supervisor about a rule.</span></p>
      </section>
    </div>
  );
}
