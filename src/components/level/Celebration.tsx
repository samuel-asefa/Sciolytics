import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check, Zap } from 'lucide-react';
import { badgeTitle } from '../../lib/level/badges';
import { elementOf, FAMILY_NAMES } from '../../lib/level/elements';
import { LEAGUES } from '../../lib/level/league';
import { dropPop, nextMoment, useLevel, type Moment, type Pop } from '../../lib/level/store';
import Bunsen from '../Bunsen';
import { Atom, ElementTile, FAMILY_COLORS } from './Atom';
import LeagueBadge from './LeagueBadge';
import Medal from './Medal';
import { useHeld } from './hold';

function XpPop({ pop }: { pop: Pop }) {
  useEffect(() => { const t = setTimeout(() => dropPop(pop.key), pop.quest ? 3400 : 1500); return () => clearTimeout(t); }, [pop]);
  return <span className={`xp-pop${pop.quest ? ' is-quest' : ''}`}>{pop.quest ? <><Check size={16} strokeWidth={3.2} /><span>{pop.quest}</span></> : <Zap size={15} fill="currentColor" />}<b className="ui-tnum">+{pop.xp} XP</b></span>;
}

const BITS = Array.from({ length: 34 }, (_, i) => ({ x: (i * 37) % 100, d: (i % 9) * 0.07, s: 0.7 + ((i * 7) % 6) / 10, r: (i * 53) % 360, c: i % 5 }));
/** Paper from the lab: dots, hexagons and strips */
function Confetti() {
  return (
    <span className="confetti" aria-hidden="true">
      {BITS.map((b, i) => <i key={i} data-c={b.c} data-k={i % 3} style={{ left: `${b.x}%`, animationDelay: `${b.d}s`, ['--r' as string]: `${b.r}deg`, ['--s' as string]: b.s }} />)}
    </span>
  );
}

function Body({ m }: { m: Moment }) {
  if (m.kind === 'level' || m.kind === 'welcome') {
    const level = m.kind === 'level' ? m.to : m.level, el = elementOf(level), color = FAMILY_COLORS[el.family];
    return (
      <>
        <div className="party-atom" style={{ ['--el' as string]: color }}><Atom n={el.n} color={color} size={230} hole={48} /><ElementTile el={el} size="lg" /></div>
        <p className="party-kicker">{m.kind === 'welcome' ? 'Your work already counts' : m.to - m.from > 1 ? `Up ${m.to - m.from} levels` : 'Level up'}</p>
        <h2 id="party-title">Level {level}: {el.name}</h2>
        {m.kind === 'welcome'
          ? <p>Levels are new here, so we counted what you’ve already done: <b>{m.xp.toLocaleString()} XP</b> over {m.days} day{m.days === 1 ? '' : 's'}{m.badges ? ` and ${m.badges} badge${m.badges === 1 ? '' : 's'}` : ''}. Every level is the next element on the periodic table.</p>
          : <p>{el.fact}</p>}
        <span className="party-family" style={{ ['--el' as string]: color }}>{FAMILY_NAMES[el.family]}</span>
      </>
    );
  }
  if (m.kind === 'league') {
    const l = LEAGUES[m.to];
    return (
      <>
        <div className="party-leagues"><LeagueBadge tier={m.from} size={84} /><ArrowRight size={30} /><LeagueBadge tier={m.to} size={140} /></div>
        <p className="party-kicker">You moved up</p>
        <h2 id="party-title">{l.name} league</h2>
        <p>{l.target ? `Reach ${l.target.toLocaleString()} XP in a week to move up again.` : 'This is the top league. From here it’s about finishing first.'}</p>
      </>
    );
  }
  const many = m.badges.length > 1;
  return (
    <>
      <div className={`party-medals${m.badges.length > 3 ? ' is-many' : ''}`}>{m.badges.slice(0, 6).map(b => <figure key={b.id}><Medal badge={b} size={many ? 104 : 168} />{many && <figcaption>{badgeTitle(b)}</figcaption>}</figure>)}</div>
      <p className="party-kicker">{many ? 'New badges' : 'New badge'}</p>
      <h2 id="party-title">{many ? `You earned ${m.badges.length} badges` : badgeTitle(m.badges[0])}</h2>
      <p>{many ? (m.badges.length > 6 ? `These and ${m.badges.length - 6} more are on your level page.` : 'They’re on your level page.') : `${m.badges[0].text}.`}</p>
    </>
  );
}

/** XP as you earn it, and the big moments once you're out of a test */
export default function Celebration({ quiet }: { quiet: boolean }) {
  const { moments, pops } = useLevel();
  const held = useHeld();
  const { pathname } = useLocation();
  const box = useRef<HTMLDivElement>(null), before = useRef<HTMLElement | null>(null);
  const m = quiet || held ? undefined : moments[0];
  const open = !!m;
  const more = m?.kind === 'league' ? { to: '/leaderboard?tab=leagues', label: 'See the league' } : { to: '/level', label: m?.kind === 'badges' ? 'See all badges' : 'See your level' };

  useEffect(() => {
    if (!open) return;
    before.current = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); nextMoment(); }
      if (e.key !== 'Tab' || !box.current) return;
      const stops = [...box.current.querySelectorAll<HTMLElement>('a, button')];
      const first = stops[0], last = stops[stops.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => { window.removeEventListener('keydown', onKey, true); before.current?.focus?.({ preventScroll: true }); };
  }, [open]);
  useEffect(() => { if (m) box.current?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true }); }, [m]);

  return (
    <>
      <div className="xp-pops" aria-live="polite">{pops.map(p => <XpPop key={p.key} pop={p} />)}</div>
      {m && (
        <div className="ui-modal-backdrop party-back" onClick={e => { if (e.target === e.currentTarget) nextMoment(); }}>
          <Confetti />
          <div className="ui-modal party" role="dialog" aria-modal="true" aria-labelledby="party-title" ref={box} key={`${m.kind}${moments.length}`}>
            <Body m={m} />
            <div className="party-foot">
              <button className="ui-btn ui-btn-ink ui-btn-lg" onClick={nextMoment}>{moments.length > 1 ? 'Next' : 'Keep going'}</button>
              {moments.length === 1 && pathname !== more.to && <Link to={more.to} className="ui-btn ui-btn-ghost ui-btn-lg" onClick={nextMoment}>{more.label}</Link>}
            </div>
            <Bunsen size={64} mood="cheer" className="party-bunsen" shadow={false} />
          </div>
        </div>
      )}
    </>
  );
}
