import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ChevronLeft, Highlighter, StickyNote, Trash2, X, PenTool, Layers, FileText, LogIn, Clock, Users, ShieldCheck, GraduationCap, Scale, Calculator,
} from 'lucide-react';
import { ruleEvent } from '../lib/ruleEvents';
import { hasBuildTool } from '../lib/buildTools/events';
import { BLURBS, loadGuide } from '../data/guides';
import { GUIDE_COUNTS } from '../data/guides/counts';
import { loadDiagrams, type DiagramSet } from '../components/guide/diagrams';
import { GuideBlockView, type TextRange } from '../components/guide/GuideBlocks';
import type { Guide, GuideFacts } from '../lib/guideFormat';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/Toast';
import PageLoadingScreen from '../components/PageLoadingScreen';
import { wikiNotesService, cheatsheetService, type WikiHighlight, type HighlightColor } from '../services/studyService';
import { EVENTS, divisionLabel, hasQuestions } from '../lib/events';
import './EventWiki.css';

const COLORS: HighlightColor[] = ['yellow', 'green', 'blue', 'pink'];

// ─── Highlight rendering ──────────────────────────────────────────────────────

/** Where the saved highlights fall in one block of text: no overlaps, in reading order. */
function findHighlights(plain: string, hls: WikiHighlight[], onOpen: (h: WikiHighlight, el: HTMLElement) => void): TextRange[] {
  if (!hls.length || !plain) return [];
  const ranges: TextRange[] = [];
  for (const h of hls) {
    const start = plain.indexOf(h.text);
    if (start < 0) continue;
    const end = start + h.text.length;
    if (ranges.some(r => start < r.end && end > r.start)) continue;
    ranges.push({
      start,
      end,
      render: (text: string, key: string, last: boolean): ReactNode => (
        <mark
          key={`${h.id}-${key}`}
          className={`wiki-hl hl-${h.color}${h.note ? ' has-note' : ''}`}
          data-hl={h.id}
          tabIndex={0}
          onClick={e => { e.stopPropagation(); onOpen(h, e.currentTarget); }}
          onKeyDown={e => { if (e.key === 'Enter') onOpen(h, e.currentTarget); }}
          title={h.note || 'Highlight: click to add a note'}
        >
          {text}
          {h.note && last && <StickyNote size={11} className="wiki-hl-note-icon" />}
        </mark>
      ),
    });
  }
  return ranges.sort((a, b) => a.start - b.start);
}

// ─── Infobox ──────────────────────────────────────────────────────────────────

function InfoboxRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <tr className="infobox-row">
      <td className="infobox-label">{label}</td>
      <td className="infobox-value">{children}</td>
    </tr>
  );
}

function Infobox({ facts, division }: { facts: GuideFacts; division?: string }) {
  const links = [
    { url: facts.official, label: 'Official event page' },
    { url: facts.wiki, label: 'Scioly.org wiki' },
    { url: facts.scioly, label: 'scio.ly guide' },
  ].filter(l => l.url);
  return (
    <aside className="wiki-infobox">
      <div className="infobox-header">Event info</div>
      <table className="infobox-table">
        <tbody>
          {division && <InfoboxRow label="Division">{division}</InfoboxRow>}
          {facts.focus && <InfoboxRow label="This season">{facts.focus}</InfoboxRow>}
          {facts.team && <InfoboxRow label="Team">{facts.team}</InfoboxRow>}
          {facts.time && <InfoboxRow label="Time">{facts.time}</InfoboxRow>}
          {facts.bring && (
            <InfoboxRow label="Bring">
              <ul className="infobox-list">{facts.bring.map((r, i) => <li key={i}>{r}</li>)}</ul>
            </InfoboxRow>
          )}
          {facts.eye && <InfoboxRow label="Eye protection">{facts.eye}</InfoboxRow>}
          {facts.impound && <InfoboxRow label="Impound">{facts.impound}</InfoboxRow>}
          {facts.score && <InfoboxRow label="Scoring">{facts.score}</InfoboxRow>}
        </tbody>
      </table>
      {links.map(l => <a key={l.label} className="infobox-link" href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
    </aside>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────

interface Popover { x: number; y: number }

export default function EventWiki() {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const { currentUser } = useAuth();
  const meta = EVENTS.find(e => e.wikiId === eventId);
  /** undefined while loading, null when there is no guide with this id */
  const [data, setData] = useState<Guide | null | undefined>(undefined);
  const [diagrams, setDiagrams] = useState<DiagramSet>({});
  const [failed, setFailed] = useState(false);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [highlights, setHighlights] = useState<WikiHighlight[]>([]);
  const [selection, setSelection] = useState<{ text: string; sectionId: string; pos: Popover } | null>(null);
  const [editing, setEditing] = useState<{ h: WikiHighlight; pos: Popover } | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const articleRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const tocBarRef = useRef<HTMLElement>(null);

  // Load the guide's own text and drawings
  useEffect(() => {
    let alive = true;
    setData(undefined);
    setFailed(false);
    if (!eventId) { setData(null); return; }
    Promise.all([loadGuide(eventId), loadDiagrams(eventId).catch(() => ({}))])
      .then(([g, d]) => { if (alive) { setDiagrams(d); setData(g); } })
      .catch(err => { console.error(err); if (alive) setFailed(true); });
    return () => { alive = false; };
  }, [eventId]);

  // Load notes
  useEffect(() => {
    if (!currentUser || !eventId) { setHighlights([]); return; }
    wikiNotesService.get(currentUser.uid, eventId).then(setHighlights).catch(console.error);
  }, [currentUser, eventId]);

  const persist = useCallback((next: WikiHighlight[]) => {
    setHighlights(next);
    if (currentUser && eventId) {
      wikiNotesService.save(currentUser.uid, eventId, next).catch(() => toast('Saved on this device only (offline?)', 'info'));
    }
  }, [currentUser, eventId, toast]);

  // Scroll spy
  useEffect(() => {
    setActiveId(null);
    if (!data) return;
    // The page arrives after its text loads, so a link to one section scrolls here
    const target = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
    if (target) target.scrollIntoView({ behavior: 'auto' });
    else window.scrollTo(0, 0);
    const els = data.sections.map(s => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(entries => {
      const v = entries.filter(e => e.isIntersecting);
      if (v.length) setActiveId(v[0].target.id);
    }, { rootMargin: '-20% 0px -70% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [eventId, data]);

  // Keep the current section in view in the phone section bar
  useEffect(() => {
    const bar = tocBarRef.current;
    const pill = bar?.querySelector<HTMLElement>('.is-active');
    if (bar && pill) bar.scrollTo({ left: pill.offsetLeft - bar.offsetLeft - 16, behavior: 'smooth' });
  }, [activeId]);

  // Text selection → highlight toolbar
  useEffect(() => {
    const onUp = () => {
      setTimeout(() => {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed || !articleRef.current || !wrapperRef.current) { setSelection(null); return; }
        const text = sel.toString().replace(/\s+/g, ' ').trim();
        if (text.length < 2) { setSelection(null); return; }
        const range = sel.getRangeAt(0);
        if (!articleRef.current.contains(range.commonAncestorContainer)) { setSelection(null); return; }
        const anchorEl = (range.commonAncestorContainer.nodeType === 1 ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement) as HTMLElement;
        const block = anchorEl.closest('[data-hl-block]');
        const section = anchorEl.closest('section.wiki-section');
        const rect = range.getBoundingClientRect();
        const wrapRect = wrapperRef.current.getBoundingClientRect();
        const pos = { x: rect.left + rect.width / 2 - wrapRect.left, y: rect.top - wrapRect.top };
        if (!block || !section) { setSelection({ text: '', sectionId: '', pos }); return; }
        setSelection({ text: text.slice(0, 600), sectionId: section.id, pos });
      }, 0);
    };
    document.addEventListener('mouseup', onUp);
    document.addEventListener('touchend', onUp);
    return () => { document.removeEventListener('mouseup', onUp); document.removeEventListener('touchend', onUp); };
  }, []);

  const addHighlight = (color: HighlightColor, withNote = false) => {
    if (!selection?.text) return;
    if (!currentUser) { toast('Sign in to save highlights', 'info'); return; }
    const h: WikiHighlight = {
      id: Math.random().toString(36).slice(2, 10),
      sectionId: selection.sectionId,
      text: selection.text,
      note: '',
      color,
      createdAt: Date.now(),
    };
    persist([...highlights, h]);
    window.getSelection()?.removeAllRanges();
    if (withNote) { setEditing({ h, pos: selection.pos }); setNoteDraft(''); }
    setSelection(null);
  };

  const openHighlight = useCallback((h: WikiHighlight, el: HTMLElement) => {
    if (!wrapperRef.current) return;
    const r = el.getBoundingClientRect();
    const w = wrapperRef.current.getBoundingClientRect();
    setEditing({ h, pos: { x: r.left + r.width / 2 - w.left, y: r.bottom - w.top + 8 } });
    setNoteDraft(h.note);
  }, []);

  const saveNote = () => {
    if (!editing) return;
    persist(highlights.map(x => (x.id === editing.h.id ? { ...x, note: noteDraft.trim() } : x)));
    setEditing(null);
  };

  const recolor = (c: HighlightColor) => {
    if (!editing) return;
    const next = highlights.map(x => (x.id === editing.h.id ? { ...x, color: c } : x));
    persist(next);
    setEditing({ ...editing, h: { ...editing.h, color: c } });
  };

  const removeHighlight = (id: string) => {
    persist(highlights.filter(x => x.id !== id));
    setEditing(null);
  };

  const bySection = useMemo(() => {
    const m: Record<string, WikiHighlight[]> = {};
    highlights.forEach(h => (m[h.sectionId] ??= []).push(h));
    return m;
  }, [highlights]);

  const exportToSheet = async () => {
    if (!currentUser || !data) return;
    const lines = [`# ${data.name}: my notes`, ''];
    data.sections.forEach(s => {
      const hs = bySection[s.id];
      if (!hs?.length) return;
      lines.push(`## ${s.title}`);
      hs.forEach(h => lines.push(`- ==${h.text}==${h.note ? ` — ${h.note}` : ''}`));
      lines.push('');
    });
    try {
      const id = await cheatsheetService.create(currentUser.uid, {
        title: `${data.name}: wiki notes`, event: data.name, content: lines.join('\n'), columns: 2, fontSize: 9, format: 'sheet',
      });
      toast('Cheat sheet created from your notes');
      navigate(`/cheatsheets/${id}`);
    } catch {
      toast('Could not create cheat sheet', 'error');
    }
  };

  if (failed) {
    return (
      <div className="ui-page">
        <div className="ui-empty">
          <h2>This guide didn’t load</h2>
          <p>Check your connection, then try again.</p>
          <button className="ui-btn ui-btn-outline" onClick={() => window.location.reload()}>Reload</button>
        </div>
      </div>
    );
  }
  if (data === undefined) return <PageLoadingScreen loading label="Opening guide" />;
  if (!data) {
    return (
      <div className="ui-page">
        <div className="ui-empty">
          <h2>Event not found</h2>
          <p>There is no guide at this address.</p>
          <Link to="/wiki" className="ui-btn ui-btn-outline">← Back to the wiki</Link>
        </div>
      </div>
    );
  }

  const finder = (sectionId: string) => (plain: string) => findHighlights(plain, bySection[sectionId] ?? [], openHighlight);

  const Icon = meta?.icon;
  const color = meta?.color ?? 'var(--primary-color)';
  const facts = data.facts;
  const division = meta ? divisionLabel(meta.divisions) : undefined;
  const cards = GUIDE_COUNTS[data.id]?.cards ?? 0;
  const rulesLink = ruleEvent(data.id) && <Link to={`/rules/${data.id}`} className="ui-btn ui-btn-outline ui-btn-sm"><Scale size={16} /> 2027 rules</Link>;
  const buildLink = hasBuildTool(data.id) && <Link to={`/build/${data.id}`} className="ui-btn ui-btn-outline ui-btn-sm"><Calculator size={16} /> Score a run</Link>;

  return (
    <div className="wiki-page-wrapper" ref={wrapperRef} style={{ ['--ev' as string]: color }} onMouseDown={e => {
      if (!(e.target as HTMLElement).closest('.wiki-pop')) setEditing(null);
    }}>
      {/* Hero */}
      <header className="wiki-hero">
        <Link to="/wiki" className="wiki-breadcrumb-link"><ChevronLeft size={16} /> Event wiki</Link>
        <div className="wiki-hero-row">
          {Icon && <span className="wiki-hero-icon"><Icon size={26} /></span>}
          <div className="wiki-hero-text">
            <h1 className="wiki-page-title">{data.name}</h1>
            <p className="wiki-lead">{BLURBS[data.id]}</p>
          </div>
        </div>
        <div className="wiki-hero-meta">
          {division && <span className="ui-chip"><GraduationCap size={13} /> {division}</span>}
          {facts.team && <span className="ui-chip"><Users size={12} /> {facts.team}</span>}
          {facts.time && <span className="ui-chip"><Clock size={12} /> {facts.time}</span>}
          {facts.eye && <span className="ui-chip"><ShieldCheck size={12} /> Eye protection: {facts.eye}</span>}
        </div>
        <div className="wiki-hero-actions">
          {currentUser ? (
            <>
              {hasQuestions(data.name) && <button className="ui-btn ui-btn-ink ui-btn-sm" onClick={() => navigate('/practice', { state: { selectedEvent: data.name } })}><PenTool size={16} /> Practice</button>}
              {meta && cards > 0 && <Link to={`/flashcards/${meta.slug}?set=terms`} className={`ui-btn ${hasQuestions(data.name) ? 'ui-btn-outline' : 'ui-btn-ink'} ui-btn-sm`}><Layers size={16} /> {cards} flashcards</Link>}
              {rulesLink}{buildLink}
              <span className="wiki-hint"><Highlighter size={16} /> Select any text to highlight or annotate</span>
            </>
          ) : (
            <Link to="/login" state={{ from: `/wiki/${eventId}` }} className="ui-btn ui-btn-ink ui-btn-sm"><LogIn size={16} /> Sign in to practice &amp; take notes</Link>
          )}
          {!currentUser && <>{rulesLink}{buildLink}</>}
        </div>
      </header>

      {/* Mobile TOC */}
      {data.sections.length > 0 && (
        <nav className="wiki-toc-mobile" aria-label="Sections" ref={tocBarRef}>
          {data.sections.map(s => (
            <a key={s.id} href={`#${s.id}`} className={activeId === s.id ? 'is-active' : ''} onClick={e => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }); }}>{s.title}</a>
          ))}
        </nav>
      )}

      <div className="wiki-body">
        <div className="wiki-sidebar-left">
          {data.sections.length > 0 && (
            <nav className="wiki-toc" aria-label="Contents">
              <div className="toc-title">On this page</div>
              <ol className="toc-list">
                {data.sections.map((s, i) => (
                  <li key={s.id} className={`toc-item ${activeId === s.id ? 'toc-active' : ''}`}>
                    <a
                      href={`#${s.id}`}
                      className="toc-link"
                      onClick={e => {
                        e.preventDefault();
                        document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' });
                        window.history.replaceState(null, '', `#${s.id}`);
                      }}
                    >
                      <span className="toc-num">{i + 1}</span>
                      {s.title}
                      {(bySection[s.id]?.length ?? 0) > 0 && <span className="toc-hl-count">{bySection[s.id].length}</span>}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>

        <article className="wiki-article" ref={articleRef}>
          {data.sections.map((section, sectionIndex) => (
            <section key={section.id} id={section.id} className="wiki-section">
              <h2 className="wiki-section-heading">
                <span className="wiki-section-num">{sectionIndex + 1}</span>
                {section.title}
              </h2>
              <div className="wiki-section-body">
                {section.blocks.map((block, i) => <GuideBlockView key={i} block={block} find={finder(section.id)} diagrams={diagrams} />)}
              </div>
            </section>
          ))}
        </article>

        <div className="wiki-sidebar-right">
          <Infobox facts={facts} division={division} />
          {currentUser && (
            <div className="wiki-notes">
              <div className="wiki-notes-head">
                <span><Highlighter size={16} /> My notes</span>
                <b className="ui-tnum">{highlights.length}</b>
              </div>
              {highlights.length === 0 ? (
                <p className="wiki-notes-empty">Select text in the article to highlight it. Click a highlight to attach a note.</p>
              ) : (
                <>
                  <ul className="wiki-notes-list">
                    {highlights.slice().sort((a, b) => b.createdAt - a.createdAt).map(h => (
                      <li key={h.id}>
                        <button
                          className={`wiki-note-item hl-border-${h.color}`}
                          onClick={() => {
                            const el = document.querySelector(`[data-hl="${h.id}"]`) as HTMLElement | null;
                            if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('is-pulse'); setTimeout(() => el.classList.remove('is-pulse'), 1200); }
                          }}
                        >
                          <span className="wiki-note-text">“{h.text.length > 90 ? h.text.slice(0, 90) + '…' : h.text}”</span>
                          {h.note && <span className="wiki-note-note">{h.note}</span>}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button className="ui-btn ui-btn-soft ui-btn-sm" style={{ width: '100%' }} onClick={exportToSheet}><FileText size={16} /> Turn into cheat sheet</button>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Selection toolbar */}
      {selection && (
        <div className="wiki-pop wiki-sel-toolbar" style={{ left: selection.pos.x, top: selection.pos.y }} onMouseDown={e => e.preventDefault()}>
          {!selection.text ? (
            <span className="wiki-sel-msg">Select within one paragraph to highlight</span>
          ) : !currentUser ? (
            <Link to="/login" state={{ from: `/wiki/${eventId}` }} className="wiki-sel-msg"><LogIn size={16} /> Sign in to highlight</Link>
          ) : (
            <>
              {COLORS.map(c => (
                <button key={c} className={`wiki-swatch sw-${c}`} aria-label={`Highlight ${c}`} onClick={() => addHighlight(c)} />
              ))}
              <span className="wiki-sel-sep" />
              <button className="wiki-sel-note" onClick={() => addHighlight('yellow', true)}><StickyNote size={16} /> Note</button>
            </>
          )}
        </div>
      )}

      {/* Highlight editor */}
      {editing && (
        <div className="wiki-pop wiki-note-pop" style={{ left: editing.pos.x, top: editing.pos.y }}>
          <div className="wiki-note-pop-head">
            <div className="wiki-note-swatches">
              {COLORS.map(c => (
                <button key={c} className={`wiki-swatch sw-${c}${editing.h.color === c ? ' is-on' : ''}`} aria-label={`Color ${c}`} onClick={() => recolor(c)} />
              ))}
            </div>
            <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={() => removeHighlight(editing.h.id)} title="Delete highlight"><Trash2 size={16} /></button>
            <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={() => setEditing(null)} aria-label="Close"><X size={16} /></button>
          </div>
          <textarea
            className="ui-input"
            rows={3}
            autoFocus
            placeholder="Note"
            value={noteDraft}
            onChange={e => setNoteDraft(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) saveNote(); }}
          />
          <div className="wiki-note-pop-foot">
            <span>⌘↵ to save</span>
            <button className="ui-btn ui-btn-ink ui-btn-sm" onClick={saveNote}>Save note</button>
          </div>
        </div>
      )}
    </div>
  );
}
