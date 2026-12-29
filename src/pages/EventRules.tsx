import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  BookOpen, Box, Calculator, Check, ChevronLeft, Clock, Glasses, Lock, NotebookText, PenTool, Printer, RotateCcw, Sparkles, TriangleAlert, Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { loadRules } from '../data/rules';
import { LEVELS, linesFor, newCount, pageOf, refFor, type Level, type RuleLine, type RuleSection, type RuleSheet } from '../lib/rulesFormat';
import { ruleEvent } from '../lib/ruleEvents';
import { hasQuestions, type Division } from '../lib/events';
import { hasBuildTool } from '../lib/buildTools/events';
import { useRulesDivision } from '../lib/useRulesDivision';
import { useAuth } from '../contexts/AuthContext';
import PageLoadingScreen from '../components/PageLoadingScreen';
import ModelSection from '../components/rules/ModelSection';
import { ManualLinks, RuleRef, RuleTags, RuleText } from '../components/rules/RuleText';
import './EventWiki.css';
import './Rules.css';

const LEVEL_KEY = 'sciolytics:rules-level';
const readLevel = (): Level => {
  try { const v = localStorage.getItem(LEVEL_KEY); return v === 'R' || v === 'S' ? v : 'N'; } catch { return 'N'; }
};

/** Check marks live in this browser, one list per event and division. */
function useChecks(id: string, division: Division) {
  const key = `sciolytics:rules-checks:${id}:${division}`;
  const read = useCallback((): string[] => {
    try { const v: unknown = JSON.parse(localStorage.getItem(key) ?? '[]'); return Array.isArray(v) ? v.filter(x => typeof x === 'string') : []; } catch { return []; }
  }, [key]);
  const [checked, setChecked] = useState<string[]>(read);
  useEffect(() => { setChecked(read()); }, [read]);
  const save = (next: string[]) => {
    setChecked(next);
    try { if (next.length) localStorage.setItem(key, JSON.stringify(next)); else localStorage.removeItem(key); } catch { /* storage unavailable */ }
  };
  return { checked, toggle: (line: string) => save(checked.includes(line) ? checked.filter(x => x !== line) : [...checked, line]), clear: () => save([]) };
}

function Fact({ icon: Icon, label, value, note }: { icon: LucideIcon; label: string; value: string; note?: string }) {
  return (
    <div className="rl-fact">
      <Icon size={18} aria-hidden="true" />
      <dt>{label}</dt>
      <dd>{value}{note && <span>{note}</span>}</dd>
    </div>
  );
}

const CALC_NAMES: Record<string, string> = { I: 'Basic, four function', II: 'Scientific or simpler', III: 'Graphing or simpler', IV: 'Any, including laptop apps' };
const EYE_NAMES: Record<string, string> = { A: 'Marked Z87', B: 'Impact, marked Z87+', C: 'Splash goggles, Z87' };

export default function EventRules() {
  const { eventId = '' } = useParams<{ eventId: string }>();
  const { currentUser } = useAuth();
  const [params, setParams] = useSearchParams();
  const [sheet, setSheet] = useState<RuleSheet | null | undefined>(undefined);
  const [failed, setFailed] = useState(false);
  const [preferred, setPreferred] = useRulesDivision();
  const [level, setLevelState] = useState<Level>(readLevel);
  const [onlyNew, setOnlyNew] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const tocBar = useRef<HTMLElement>(null);
  const event = eventId === 'general' ? undefined : ruleEvent(eventId);

  useEffect(() => {
    let alive = true;
    setSheet(undefined);
    setFailed(false);
    setOnlyNew(false);
    loadRules(eventId).then(s => { if (alive) setSheet(s); }).catch(err => { console.error(err); if (alive) setFailed(true); });
    return () => { alive = false; };
  }, [eventId]);

  // A shared link can name a division; an event with one division always shows that one
  const asked = params.get('division');
  const wanted: Division = asked === 'B' || asked === 'C' ? asked : preferred;
  const division: Division = sheet && !sheet.divisions.includes(wanted) ? sheet.divisions[0] : wanted;
  const { checked, toggle, clear } = useChecks(eventId, division);

  const setDivision = (d: Division) => {
    setPreferred(d);
    if (asked) setParams({}, { replace: true });
  };
  const setLevel = (l: Level) => {
    setLevelState(l);
    try { localStorage.setItem(LEVEL_KEY, l); } catch { /* storage unavailable */ }
  };

  const sections = useMemo(() => (sheet ? sheet.sections
    .map(s => ({ s, lines: linesFor(s, division, level).filter(l => !onlyNew || l.isNew) }))
    .filter(x => x.lines.length > 0) : []), [sheet, division, level, onlyNew]);
  const hasModel = !!sheet?.model && !onlyNew;
  const toc = useMemo(() => [...(hasModel ? [{ id: 'model', title: 'See it in 3D' }] : []), ...sections.map(x => ({ id: x.s.id, title: x.s.title }))], [hasModel, sections]);

  useEffect(() => {
    if (!toc.length) return;
    const io = new IntersectionObserver(es => { const v = es.find(e => e.isIntersecting); if (v) setActiveId(v.target.id); }, { rootMargin: '-20% 0px -70% 0px' });
    toc.forEach(t => { const el = document.getElementById(t.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [toc]);
  useEffect(() => {
    if (!sheet || !window.location.hash) return;
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'auto' });
  }, [sheet]);
  useEffect(() => {
    const pill = tocBar.current?.querySelector<HTMLElement>('.is-active');
    if (tocBar.current && pill) tocBar.current.scrollTo({ left: pill.offsetLeft - tocBar.current.offsetLeft - 16, behavior: 'smooth' });
  }, [activeId]);

  if (failed) {
    return (
      <div className="ui-page"><div className="ui-empty">
        <h2>These rules didn’t load</h2>
        <p>Check your connection, then try again.</p>
        <button className="ui-btn ui-btn-outline" onClick={() => window.location.reload()}>Reload</button>
      </div></div>
    );
  }
  if (sheet === undefined) return <PageLoadingScreen loading label="Opening rules" />;
  if (!sheet || !event) {
    return (
      <div className="ui-page"><div className="ui-empty">
        <h2>Event not found</h2>
        <p>There are no rules at this address.</p>
        <Link to="/rules" className="ui-btn ui-btn-outline">Back to the rules</Link>
      </div></div>
    );
  }

  const Icon = event.icon;
  const f = sheet.facts[division] ?? {};
  const fresh = newCount(sheet, division);
  const page = sheet.pages[division];
  const levelled = sheet.sections.some(s => linesFor(s, division, 'N').some(l => l.level !== 'R'));
  const allChecks = sheet.sections.filter(s => s.kind === 'check').flatMap(s => linesFor(s, division, level));
  const done = allChecks.filter(l => checked.includes(l.id)).length;
  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    window.history.replaceState(window.history.state, '', `#${id}`);
  };

  return (
    <div className="wiki-page-wrapper rl-page" style={{ ['--ev' as string]: event.color }}>
      <header className="wiki-hero">
        <Link to="/rules" className="wiki-breadcrumb-link"><ChevronLeft size={16} /> 2027 rules</Link>
        <div className="wiki-hero-row">
          <span className="wiki-hero-icon"><Icon size={26} /></span>
          <div className="wiki-hero-text">
            <h1 className="wiki-page-title">{event.name} rules</h1>
            <p className="wiki-lead">{sheet.sum}</p>
            <p className="rl-print">Division {division}, {LEVELS.find(l => l.id === level)?.label}, 2027 season. In our own words. The official manual decides. sciolytics.vercel.app</p>
          </div>
        </div>
        <dl className="rl-facts">
          {f.team && <Fact icon={Users} label="Team" value={`Up to ${f.team} people`} />}
          {f.time && <Fact icon={Clock} label="Time" value={f.time} />}
          <Fact icon={NotebookText} label="Notes" value={f.notes ?? 'None'} />
          <Fact icon={Calculator} label="Calculator" value={!f.calc ? 'None listed' : f.calc.length > 3 ? f.calc : `Class ${f.calc}`} note={f.calc && CALC_NAMES[f.calc]} />
          <Fact icon={Glasses} label="Eye protection" value={f.eye ? `Type ${f.eye}` : 'Not needed'} note={f.eye && EYE_NAMES[f.eye]} />
          <Fact icon={Lock} label="Impound" value={f.impound ?? 'No'} />
        </dl>
        <div className="rl-bar">
          {sheet.divisions.length > 1 ? (
            <div className="ui-segment" role="group" aria-label="Division">
              {sheet.divisions.map(d => <button key={d} className={division === d ? 'is-active' : ''} aria-pressed={division === d} onClick={() => setDivision(d)}>Division {d}</button>)}
            </div>
          ) : <span className="ui-chip">Division {division} only</span>}
          {levelled && (
            <div className="ui-segment" role="group" aria-label="Show rules up to">
              {LEVELS.map(l => <button key={l.id} className={level === l.id ? 'is-active' : ''} aria-pressed={level === l.id} onClick={() => setLevel(l.id)} title={l.id === 'R' ? 'Hide topics that start at State or Nationals' : l.id === 'S' ? 'Hide topics that are only at Nationals' : 'Show everything'}>{l.label}</button>)}
            </div>
          )}
          {fresh > 0 && <button className={`ui-chip${onlyNew ? ' is-active' : ''}`} aria-pressed={onlyNew} onClick={() => setOnlyNew(v => !v)}><Sparkles size={14} /> New for 2027 <span className="ui-tnum">{fresh}</span></button>}
          <span className="rl-bar-end">
            {hasBuildTool(event.wikiId) && <Link to={`/build/${event.wikiId}`} className="ui-btn ui-btn-outline ui-btn-sm"><Calculator size={16} /> Score a run</Link>}
            {!sheet.trial && <Link to={`/wiki/${event.wikiId}`} className="ui-btn ui-btn-outline ui-btn-sm"><BookOpen size={16} /> Guide</Link>}
            {currentUser && hasQuestions(event.name) && <Link to="/practice" state={{ selectedEvent: event.name }} className="ui-btn ui-btn-ink ui-btn-sm"><PenTool size={16} /> Practice</Link>}
            <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={() => window.print()} aria-label="Print this page" title="Print"><Printer size={16} /></button>
          </span>
        </div>
      </header>

      <nav className="wiki-toc-mobile" aria-label="Sections" ref={tocBar}>
        {toc.map(t => <a key={t.id} href={`#${t.id}`} className={activeId === t.id ? 'is-active' : ''} onClick={jump(t.id)}>{t.title}</a>)}
      </nav>

      {hasModel && (
        <section id="model" className="rl-model" aria-labelledby="model-title">
          <h2 id="model-title">See it in 3D</h2>
          <ModelSection name={sheet.model!} title={event.name} division={division} />
        </section>
      )}

      <div className="wiki-body">
        <div className="wiki-sidebar-left">
          <nav className="wiki-toc" aria-label="Contents">
            <div className="toc-title">On this page</div>
            <ol className="toc-list">
              {toc.map(t => (
                <li key={t.id} className={`toc-item ${activeId === t.id ? 'toc-active' : ''}`}>
                  <a href={`#${t.id}`} className="toc-link" onClick={jump(t.id)}>{t.title}{t.id === 'model' && <Box size={14} />}</a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <article className="wiki-article">
          {sections.map(({ s, lines }) => (
            <section key={s.id} id={s.id} className="wiki-section">
              <h2 className="wiki-section-heading">{s.title}</h2>
              <SectionBody section={s} lines={lines} sheet={sheet} division={division} checked={checked} toggle={toggle} />
            </section>
          ))}
          {!sections.length && <div className="ui-empty"><p>Nothing new at this level.</p><button className="ui-btn ui-btn-outline" onClick={() => { setOnlyNew(false); setLevel('N'); }}>Show every rule</button></div>}
        </article>

        <div className="wiki-sidebar-right">
          {allChecks.length > 0 && (
            <div className="wiki-notes rl-ready">
              <div className="wiki-notes-head"><span><Check size={16} /> Ready to go</span><b className="ui-tnum">{done} of {allChecks.length}</b></div>
              <div className="ui-progress" role="progressbar" aria-valuemin={0} aria-valuemax={allChecks.length} aria-valuenow={done} aria-label="Items packed"><span style={{ width: `${(done / allChecks.length) * 100}%` }} /></div>
              <p className="wiki-notes-empty">{done === allChecks.length ? 'Everything on the lists is checked off.' : 'Check things off as you pack. Your marks stay in this browser.'}</p>
              {done > 0 && <button className="ui-btn ui-btn-ghost ui-btn-sm" onClick={clear}><RotateCcw size={14} /> Start over</button>}
            </div>
          )}
          <aside className="wiki-infobox">
            <div className="infobox-header">Check the source</div>
            <div className="rl-side">
              <p>This is our own summary, not the official text. Tap a rule number to open its page in the manual. If the two ever disagree, the manual is right.</p>
              <ManualLinks division={division} page={page} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

// ─── One section ──────────────────────────────────────────────────────────────

interface BodyProps { section: RuleSection; lines: RuleLine[]; sheet: RuleSheet; division: Division; checked: string[]; toggle: (id: string) => void }

function SectionBody({ section, lines, sheet, division, checked, toggle }: BodyProps) {
  const ref = (l: RuleLine) => {
    const value = refFor(l.ref, division);
    return value ? <RuleRef value={value} division={division} page={pageOf(sheet, division, value)} /> : null;
  };
  const formulas = lines.filter(l => l.type === 'formula');
  const limits = lines.filter(l => l.type === 'limit');
  const notes = lines.filter(l => l.type === 'note');
  const rules = lines.filter(l => l.type === 'rule');

  return (
    <>
      {formulas.length > 0 && (
        <dl className="rl-formulas">
          {formulas.map((l, i) => {
            const [left, ...right] = l.text.split(' = ');
            return <div key={l.id} className={i === 0 ? 'is-main' : ''}><dt>{left}</dt><dd>{right.join(' = ')}</dd></div>;
          })}
        </dl>
      )}
      {limits.length > 0 && (
        <table className="rl-limits">
          <tbody>{limits.map(l => <tr key={l.id}><th scope="row">{l.label}<RuleTags line={l} /></th><td><RuleText text={l.text} /></td><td>{ref(l)}</td></tr>)}</tbody>
        </table>
      )}
      {notes.map(l => <p key={l.id} className="rl-note"><TriangleAlert size={16} /> <span><RuleText text={l.text} /></span></p>)}
      {rules.length > 0 && (section.kind === 'check' ? (
        <ul className="rl-checks">
          {rules.map(l => (
            <li key={l.id} className={checked.includes(l.id) ? 'is-done' : ''}>
              <label>
                <input type="checkbox" checked={checked.includes(l.id)} onChange={() => toggle(l.id)} />
                <span className="rl-box" aria-hidden="true"><Check size={14} strokeWidth={3} /></span>
                <span className="rl-check-text"><RuleText text={l.text} /> <RuleTags line={l} /></span>
              </label>
              {ref(l)}
            </li>
          ))}
        </ul>
      ) : (
        <ul className="wiki-list rl-list">
          {rules.map(l => <li key={l.id}><RuleText text={l.text} /> <RuleTags line={l} />{ref(l)}</li>)}
        </ul>
      ))}
    </>
  );
}
