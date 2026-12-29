import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Lock, Snowflake, Trophy } from 'lucide-react';
import Bunsen from '../components/Bunsen';
import PageLoadingScreen from '../components/PageLoadingScreen';
import { Atom, ElementTile, FAMILY_COLORS } from '../components/level/Atom';
import LeagueBadge from '../components/level/LeagueBadge';
import Medal from '../components/level/Medal';
import Quests from '../components/level/Quests';
import { METALS, nearest, type Badge } from '../lib/level/badges';
import { elementOf, ELEMENTS, FAMILY_NAMES, type Element, type Family } from '../lib/level/elements';
import { DAY_CAP, HALF_AFTER, LIMIT, studied, weekXp, XP, xpAt } from '../lib/level/engine';
import { useLevel, type LevelView } from '../lib/level/store';
import { fromKey, shift } from '../lib/days';
import './Level.css';

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const dayName = (k: string) => fromKey(k).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });

/** This week's XP by day, with last week behind it */
function Week({ lv }: { lv: LevelView }) {
  const { week } = lv.league, last = shift(week, -7);
  const rows = DAY_NAMES.map((name, i) => ({ name, key: shift(week, i), now: lv.days[shift(week, i)]?.xp ?? 0, then: lv.days[shift(last, i)]?.xp ?? 0 }));
  const top = Math.max(60, ...rows.map(r => Math.max(r.now, r.then)));
  const now = weekXp(lv.days, week), upTo = rows.filter(r => r.key <= lv.today).reduce((n, r) => n + r.then, 0), diff = now - upTo;
  const lastAll = weekXp(lv.days, last);
  return (
    <section className="panel">
      <div className="panel-head">
        <div><h2>You against last week</h2><p>{!lastAll ? 'Next week you’ll have something to beat' : diff > 0 ? `${diff.toLocaleString()} XP ahead of where you were` : diff < 0 ? `${(-diff).toLocaleString()} XP behind where you were` : 'Dead even so far'}</p></div>
        <span className="lv-week-sum ui-tnum">{now.toLocaleString()}<small> XP</small></span>
      </div>
      <div className="lv-week" role="list">
        {rows.map(r => (
          <span key={r.key} role="listitem" className={r.key === lv.today ? 'is-today' : ''} title={`${dayName(r.key)}: ${r.now} XP. Last week: ${r.then} XP.`} aria-label={`${r.name}: ${r.now} XP, last week ${r.then}`}>
            <span className="lv-week-bars"><i className="is-then" style={{ height: `${(r.then / top) * 100}%` }} /><i className="is-now" style={{ height: `${(r.now / top) * 100}%` }} /></span>
            <em>{r.name}</em>
          </span>
        ))}
      </div>
      <p className="lv-key"><span><i className="is-now" />This week</span><span><i className="is-then" />Last week</span></p>
    </section>
  );
}

function StreakCard({ lv }: { lv: LevelView }) {
  const { streak, today } = lv;
  const start = shift(lv.league.week, -21);
  const cells = Array.from({ length: 28 }, (_, i) => shift(start, i));
  return (
    <section className="panel">
      <div className="panel-head">
        <div><h2>Streak</h2><p>{streak.now === 0 ? 'Study today to start one' : streak.today ? 'Today counts. See you tomorrow.' : 'Study today to keep it going'}</p></div>
        <span className="lv-freezes" title="A streak freeze covers a day you miss. You earn one every seven days and can hold two." aria-label={`${streak.freezes} of 2 streak freezes`}>{[0, 1].map(i => <Snowflake key={i} size={20} strokeWidth={2.4} className={i < streak.freezes ? 'is-on' : ''} />)}</span>
      </div>
      <div className="lv-streak">
        <div className={`lv-flame${streak.now ? '' : ' is-out'}`}><Flame size={58} strokeWidth={1.6} fill="currentColor" /><b className="ui-tnum">{streak.now}</b><span>day{streak.now === 1 ? '' : 's'}</span></div>
        <div className="lv-cal" role="img" aria-label={`Studied on ${cells.filter(k => studied(lv.days[k])).length} of the last ${cells.filter(k => k <= today).length} days`}>
          {DAY_NAMES.map(d => <em key={d}>{d[0]}</em>)}
          {cells.map(k => <i key={k} title={`${dayName(k)}${studied(lv.days[k]) ? `: ${lv.days[k].xp} XP` : streak.frozen.has(k) ? ': covered by a freeze' : ''}`} className={`${studied(lv.days[k]) ? 'is-on' : streak.frozen.has(k) ? 'is-frozen' : ''}${k === today ? ' is-today' : ''}${k > today ? ' is-next' : ''}`}>{streak.frozen.has(k) && <Snowflake size={12} strokeWidth={2.6} />}</i>)}
        </div>
      </div>
      <p className="lv-small">Longest so far: {streak.best} day{streak.best === 1 ? '' : 's'}. Every seven days in a row earns a freeze, which covers a missed day by itself.</p>
    </section>
  );
}

function Table({ level, xp }: { level: number; xp: number }) {
  const [picked, setPicked] = useState<Element | null>(null);
  const el = picked ?? elementOf(level), open = el.n <= level;
  const families = useMemo(() => [...new Set(ELEMENTS.map(e => e.family))] as Family[], []);
  return (
    <section className="panel">
      <div className="panel-head"><div><h2>Your periodic table</h2><p>{level} of 118 elements. Every level fills in the next one.</p></div></div>
      <div className="pt-wrap">
        <div className="pt" role="group" aria-label="Periodic table of your levels">
          {ELEMENTS.map(e => (
            <button key={e.n} style={{ gridRow: e.row > 7 ? e.row + 1 : e.row, gridColumn: e.col, ['--el' as string]: FAMILY_COLORS[e.family] }} className={`pt-cell${e.n <= level ? ' is-open' : ''}${e.n === level ? ' is-now' : ''}${el.n === e.n ? ' is-picked' : ''}`}
              onClick={() => setPicked(e)} onMouseEnter={() => setPicked(e)} onFocus={() => setPicked(e)} aria-label={`${e.name}, level ${e.n}${e.n <= level ? '' : ', not reached yet'}`} tabIndex={e.n === el.n ? 0 : -1}
              onKeyDown={k => {
                const by = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 18, ArrowUp: -18 }[k.key];
                if (!by) return;
                k.preventDefault();
                const all = k.currentTarget.parentElement!.querySelectorAll<HTMLElement>('.pt-cell');
                all[Math.max(0, Math.min(117, e.n - 1 + by))].focus();
              }}>
              <b>{e.symbol}</b>
            </button>
          ))}
          <span className="pt-gap" style={{ gridRow: 8, gridColumn: '1 / -1' }} />
        </div>
      </div>
      <div className="pt-info">
        {open ? <ElementTile el={el} /> : <span className="el-tile is-md is-closed"><span className="el-n">{el.n}</span><Lock size={20} strokeWidth={2.2} /><span className="el-name">{el.name}</span></span>}
        <div><b>Level {el.n}: {el.name}</b><p>{open ? el.fact : `${(xpAt(el.n) - xp).toLocaleString()} more XP to reach it.`}</p></div>
        <span className="pt-family" style={{ ['--el' as string]: FAMILY_COLORS[el.family] }}>{FAMILY_NAMES[el.family]}</span>
      </div>
      <ul className="pt-key">{families.map(f => <li key={f} style={{ ['--el' as string]: FAMILY_COLORS[f] }}>{f === 'noble' ? 'Noble gases' : `${FAMILY_NAMES[f]}s`}</li>)}</ul>
    </section>
  );
}

function Cabinet({ badges }: { badges: Badge[] }) {
  const families = useMemo(() => {
    const map = new Map<string, Badge[]>();
    badges.forEach(b => map.set(b.family, [...(map.get(b.family) ?? []), b]));
    return [...map.values()];
  }, [badges]);
  const next = nearest(badges, 3), got = badges.filter(b => b.got).length;
  return (
    <section>
      <div className="section-head"><h2>Badges</h2><span className="ui-muted">{got} of {badges.length} earned</span></div>
      {next.length > 0 && next[0].have > 0 && (
        <div className="lv-near">
          {next.filter(b => b.have > 0).map(b => <div key={b.id}><Medal badge={{ ...b, got: true }} size={54} /><div><b>{b.text}</b><span className="ui-progress"><span style={{ width: `${(b.have / b.need) * 100}%` }} /></span><span className="ui-tnum">{b.have.toLocaleString()} of {b.need.toLocaleString()}</span></div></div>)}
        </div>
      )}
      <div className="lv-badges">
        {families.map(list => {
          const top = [...list].reverse().find(b => b.got), goal = list.find(b => !b.got), b = top ?? list[0];
          return (
            <div key={b.family} className={`lv-badge${top ? '' : ' is-locked'}`}>
              <Medal badge={b} size={92} />
              <b>{b.name}</b>
              <span className="lv-badge-text">{goal ? goal.text : b.metal === null ? b.text : 'All four metals earned'}</span>
              {b.metal !== null && <span className="lv-metals" aria-label={`${list.filter(x => x.got).length} of 4 metals`}>{list.map((x, i) => <i key={x.id} data-m={i} className={x.got ? 'is-on' : ''} title={`${METALS[i]}: ${x.text}`} />)}</span>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

const EARN: [string, string][] = [
  ['A question right the first time', `${XP.Easy}, ${XP.Medium} or ${XP.Hard} by difficulty`],
  ['One you missed before, right now', `${XP.comeback} more on top`],
  ['Right again on a later day', String(XP.again)],
  ['Trying a new question and missing it', String(XP.tried)],
  ['A flashcard', `${XP.card}, up to ${LIMIT.cards} a day`],
  ['Question Rush', `its questions, plus ${XP.star} a star`],
  ['A test of ten or more with nothing wrong', String(XP.perfect)],
  ['Something ticked off your study plan', `${XP.task}, up to ${LIMIT.tasks} a day`],
  ['A build event run in your log', `${XP.build}, up to ${LIMIT.builds} a day`],
  ['A right answer on a community test or your own', `${XP.own}, up to ${LIMIT.own} a day`],
  ['A Rush duel', `${XP.duel}, and ${XP.win} more if you win`],
];

export default function LevelPage() {
  const lv = useLevel();
  if (!lv.ready) return <PageLoadingScreen loading label="Counting your electrons" />;
  const { level } = lv, el = elementOf(level.level), next = elementOf(level.level + 1), color = FAMILY_COLORS[el.family];
  return (
    <div className="ui-page lv">
      <section className="lv-hero" style={{ ['--el' as string]: color }}>
        <Atom n={el.n} color={color} size={250} className="lv-atom" />
        <div className="lv-hero-text">
          <span className="lv-kicker">Level {level.level}</span>
          <h1>{el.name}</h1>
          <p>{el.fact}</p>
          <div className="lv-bar">
            <span className="lv-tube" role="progressbar" aria-valuemin={0} aria-valuemax={level.need} aria-valuenow={Math.min(level.into, level.need)} aria-label="Progress to the next level"><i style={{ width: `${Math.max(2, level.share * 100)}%` }} /></span>
            <span className="lv-bar-text"><b className="ui-tnum">{lv.xp.toLocaleString()} XP</b><span>{level.left ? `${level.left.toLocaleString()} to ${next.name}` : 'The whole table is yours'}</span></span>
          </div>
        </div>
        <ElementTile el={el} size="lg" className="lv-hero-tile" />
      </section>
      {lv.failed && <p className="lv-warn">We couldn’t reach your account just now, so this is the copy in this browser. New XP will save when you’re back online.</p>}

      <div className="lv-row">
        <section className="panel"><div className="panel-head"><div><h2>Quests</h2><p>Three a day, one a week</p></div></div><Quests lv={lv} /></section>
        <div className="lv-col">
          <StreakCard lv={lv} />
          <Link to="/leaderboard?tab=leagues" className="panel lv-league">
            <LeagueBadge tier={lv.league.league.tier} size={64} />
            <span><b>{lv.league.league.name} league</b><span>{lv.league.moves ? 'Target reached. You move up on Monday.' : lv.league.league.target ? `${(lv.league.league.target - lv.league.xp).toLocaleString()} more XP this week to move up` : 'This is the top league'}</span></span>
            <Trophy size={20} />
          </Link>
        </div>
      </div>

      <Week lv={lv} />
      <Table level={level.level} xp={lv.xp} />
      <Cabinet badges={lv.badges} />

      <details className="panel lv-how">
        <summary>How XP works</summary>
        <dl>{EARN.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <p>The same question doesn’t pay twice in a day, and answers given faster than anyone could read them don’t count. After {HALF_AFTER.toLocaleString()} XP in a day everything is worth half, and a day holds {DAY_CAP.toLocaleString()} at most.</p>
        <p>You can turn the pop-ups off in <Link to="/settings#levels">Settings</Link>.</p>
      </details>
      {lv.xp === 0 && <div className="lv-start"><Bunsen size={74} /><p>Five or six right answers will take you from hydrogen to helium.</p><Link to="/practice" className="ui-btn ui-btn-ink">Start practicing</Link></div>}
    </div>
  );
}
