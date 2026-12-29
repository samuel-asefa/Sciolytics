import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Check, Crown, Flame, Hand, Pencil, RefreshCw, Swords, Timer, Trash2, Trophy, Users, Zap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Bunsen from '../components/Bunsen';
import { Dialog } from '../components/Dialog';
import PageLoadingScreen from '../components/PageLoadingScreen';
import { PageHead } from '../components/PageHead';
import Sticker from '../components/Sticker';
import { useToast } from '../components/Toast';
import BoardFace from '../components/level/BoardFace';
import LeagueBadge from '../components/level/LeagueBadge';
import LeagueForm from '../components/level/LeagueForm';
import { LEAGUES } from '../lib/level/league';
import { FACES, shownName } from '../lib/level/names';
import { nameIn, outcomeOf, useSocial, type TeamLive } from '../lib/level/social';
import { boardOf, inLeague, leaveLeague, pickFace, recordCheer, recordTeamGoal, setTeamSharing, TEAM_XP, useLevel, type LevelView } from '../lib/level/store';
import { eventMeta } from '../lib/events';
import { fromKey, shift, todayKey } from '../lib/days';
import { SUPPORT_EMAIL } from '../lib/site';
import { isAdmin } from '../services/firestoreService';
import { levelService, type BoardRow, type Cheer, type Duel, type TeamScore } from '../services/levelService';
import './Leaderboard.css';

type Tab = 'team' | 'leagues' | 'duels';
/** What each person on the board adds to the team's goal */
const EACH = 500;

const daysLeft = (week: string) => { const n = Math.max(1, Math.ceil((fromKey(shift(week, 7)).getTime() - Date.now()) / 86400000)); return n === 1 ? 'Ends tonight' : `${n} days left`; };
const place = (n: number) => `${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`;

function Faces({ lv, onClose }: { lv: LevelView; onClose: () => void }) {
  return (
    <div className="lb-faces">
      <div className="lb-faces-head"><b>Your face on the boards</b><button className="ui-btn ui-btn-ghost ui-btn-sm" onClick={onClose}>Done</button></div>
      <div className="lb-faces-grid">
        {FACES.map((f, i) => {
          const open = lv.level.level >= f.level;
          return <button key={f.name} disabled={!open} className={(lv.me.face ?? 0) === i ? 'is-active' : ''} aria-pressed={(lv.me.face ?? 0) === i} onClick={() => pickFace(i)}><BoardFace face={i} size={56} locked={!open} /><span>{open ? f.name : `Level ${f.level}`}</span></button>;
        })}
      </div>
    </div>
  );
}

/** First, second and third. The list under it says the same, so screen readers skip this. */
function Podium({ top }: { top: { id: string; name: string; sub?: string; face: number; xp: number }[] }) {
  return (
    <div className="lb-podium" aria-hidden="true">
      {[top[1], top[0], top[2]].map((r, i) => (
        <div key={r.id} data-p={[2, 1, 3][i]}>
          {i === 1 && <Crown size={26} fill="currentColor" className="lb-crown" />}
          <BoardFace face={r.face} size={i === 1 ? 84 : 64} />
          <b>{r.name}</b>{r.sub && <small>{r.sub}</small>}
          <span className="lb-step"><em>{[2, 1, 3][i]}</em><span className="ui-tnum">{r.xp.toLocaleString()} XP</span></span>
        </div>
      ))}
    </div>
  );
}

// ── Team ──
interface Row { uid: string; name: string; xp: number; today: number; level: number; streak: number; face: number; last: number }

/** The week's total against the team's goal */
function TeamGoal({ sum, goal, name }: { sum: number; goal: number; name: string }) {
  const share = Math.min(1, sum / goal), full = share >= 1;
  return (
    <section className={`lb-goal${full ? ' is-full' : ''}`}>
      <Bunsen size={116} mood={full ? 'cheer' : 'happy'} level={share} className="is-filling" />
      <div>
        <h2>{full ? 'Team goal reached' : `${name}’s goal this week`}</h2>
        <p>{full ? `Everyone who added to it gets ${TEAM_XP} XP.` : `Reach it together by Sunday night and everyone who added to it gets ${TEAM_XP} XP.`}</p>
        <span className="lv-tube is-ink" role="progressbar" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={Math.min(sum, goal)} aria-label="Team goal"><i style={{ width: `${share * 100}%` }} /></span>
        <span className="lb-note ui-tnum"><b>{sum.toLocaleString()}</b> of {goal.toLocaleString()} XP</span>
      </div>
    </section>
  );
}

function TeamBoard({ live, lv, uid }: { live: TeamLive; lv: LevelView; uid: string }) {
  const toast = useToast();
  const navigate = useNavigate();
  const [scores, setScores] = useState<TeamScore[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [sent, setSent] = useState<Cheer[]>([]);
  const teamId = live.team.id, today = todayKey(), { week } = lv.league, last = shift(week, -7);

  useEffect(() => { setScores(null); setFailed(false); return levelService.watchScores(teamId, setScores, () => setFailed(true)); }, [teamId]);
  useEffect(() => levelService.watchCheers(teamId, 'from', uid, list => {
    setSent(list.filter(c => c.day === today));
    const old = list.filter(c => c.day < today).map(c => c.id);
    if (old.length) void levelService.clearCheers(teamId, old).catch(() => {});
  }), [teamId, uid, today]);

  const rows = useMemo<Row[]>(() => (scores ?? []).filter(s => live.team.members.includes(s.uid)).map(s => {
    const me = s.uid === uid;
    return {
      uid: s.uid, name: nameIn(live, s.uid), level: me ? lv.level.level : s.level, face: me ? lv.me.face ?? 0 : s.face,
      // An entry from last week counts as last week's, until its owner studies again
      xp: me ? lv.league.xp : s.week === week ? s.xp : 0, last: s.week === week ? s.last : s.week === last ? s.xp : 0,
      today: me ? lv.day.xp : s.day === today ? s.today : 0,
      streak: me ? lv.streak.now : s.day >= shift(today, -1) ? s.streak : 0,
    };
  }).sort((a, b) => b.xp - a.xp || b.last - a.last || a.name.localeCompare(b.name)), [scores, live, uid, lv, week, last, today]);

  const sum = rows.reduce((n, r) => n + r.xp, 0), goal = Math.max(1, rows.length) * EACH;
  const mine = rows.find(r => r.uid === uid);
  const earned = rows.length > 1 && sum >= goal && !!mine?.xp;
  useEffect(() => { if (earned) recordTeamGoal(); }, [earned]);

  if (failed) return <div className="ui-empty"><Bunsen size={74} mood="think" /><h3>The board didn’t load</h3><p>Check your connection and open this page again.</p></div>;
  if (!scores) return <div className="ui-skeleton" style={{ height: 320 }} />;

  const others = live.team.members.length - rows.length;
  const champion = [...rows].sort((a, b) => b.last - a.last)[0];
  const cheer = async (r: Row) => {
    setSent(s => [...s, { id: r.uid, from: uid, to: r.uid, day: today, seen: false }]);
    try { await levelService.cheer(teamId, uid, r.uid, today); recordCheer(); toast(`High five sent to ${r.name.split(' ')[0]}`); }
    catch { setSent(s => s.filter(c => c.to !== r.uid)); toast('Could not send that. Try again.', 'error'); }
  };
  const podium = rows.filter(r => r.xp > 0).slice(0, 3);
  const showPodium = podium.length === 3;

  return (
    <>
      <TeamGoal sum={sum} goal={goal} name={live.team.name} />
      <section className="panel lb-board">
        <div className="panel-head">
          <div><h2>This week</h2><p>{daysLeft(week)}{champion?.last ? `. ${champion.uid === uid ? 'You' : champion.name.split(' ')[0]} won last week with ${champion.last.toLocaleString()} XP.` : '. Starts over every Monday.'}</p></div>
        </div>
        {showPodium && <Podium top={podium.map(r => ({ id: r.uid, name: r.uid === uid ? 'You' : r.name.split(' ')[0], face: r.face, xp: r.xp }))} />}
        <ol className="lb-list">
          {rows.map((r, i) => {
            const done = sent.some(c => c.to === r.uid);
            return (
              <li key={r.uid} className={r.uid === uid ? 'is-me' : ''}>
                <span className="lb-place ui-tnum">{r.xp ? i + 1 : '–'}</span>
                <BoardFace face={r.face} size={44} />
                <span className="lb-who"><b>{r.uid === uid ? `${r.name} (you)` : r.name}</b><span>Level {r.level}{r.today ? `, ${r.today} XP today` : ''}</span></span>
                <span className={`lb-streak ui-tnum${r.streak >= 3 ? ' is-hot' : ''}`} title={`${r.streak} day streak`}><Flame size={17} fill={r.streak >= 3 ? 'currentColor' : 'none'} />{r.streak}</span>
                <span className="lb-xp ui-tnum"><b>{r.xp.toLocaleString()}</b> XP</span>
                <span className="lb-act">
                  {r.uid !== uid && <>
                    <button className={`ui-btn ui-btn-sm ui-btn-icon ${done ? 'ui-btn-ghost' : 'ui-btn-soft'}`} disabled={done} onClick={() => void cheer(r)} aria-label={done ? `You high-fived ${r.name} today` : `High five ${r.name}`} title={done ? 'Sent today' : 'High five'}>{done ? <Check size={16} /> : <Hand size={16} />}</button>
                    <button className="ui-btn ui-btn-sm ui-btn-icon ui-btn-outline" onClick={() => navigate('/rush', { state: { rival: { teamId, uid: r.uid, name: r.name } } })} aria-label={`Duel ${r.name}`} title="Duel"><Swords size={16} /></button>
                  </>}
                </span>
              </li>
            );
          })}
        </ol>
        {others > 0 && <p className="lb-foot"><Users size={16} />{others === 1 ? 'One person on the team hasn’t' : `${others} people on the team haven’t`} joined the board yet. They can from this page.</p>}
      </section>
    </>
  );
}

function TeamTab({ lv, uid }: { lv: LevelView; uid: string }) {
  const toast = useToast();
  const social = useSocial();
  const [picked, setPicked] = useState('');
  const [busy, setBusy] = useState(false);
  const live = social.teams.find(t => t.team.id === picked) ?? social.teams[0];

  if (!social.ready) return <div className="ui-skeleton" style={{ height: 320 }} />;
  if (social.failed) return <div className="ui-empty"><Bunsen size={74} mood="think" /><h3>Your teams didn’t load</h3><p>Check your connection and open this page again.</p></div>;
  if (!live) return (
    <div className="ui-empty lb-empty"><Bunsen size={92} mood="think" /><h3>No team yet</h3><p>Start one or join with a code, and your team gets its own board, a weekly goal and duels.</p><Link to="/teams" className="ui-btn ui-btn-ink">Open Team HQ</Link></div>
  );
  if (!lv.me.team) {
    const join = async () => { setBusy(true); try { await setTeamSharing(true); } catch { toast('Could not join. Check your connection and try again.', 'error'); } finally { setBusy(false); } };
    return (
      <section className="lb-join">
        <Sticker name="trophy" size={104} />
        <div>
          <h2>Join {live.team.name}’s board?</h2>
          <p>People on {social.teams.length > 1 ? 'your teams' : 'your team'} will see your XP for this week and today, your level, your streak and the face you pick, next to the name they already know. They never see your answers, your accuracy or which events you got wrong.</p>
          <div className="lb-join-act"><button className="ui-btn ui-btn-ink ui-btn-lg" disabled={busy} onClick={() => void join()}>Join the board</button><span>You can leave any time.</span></div>
        </div>
      </section>
    );
  }
  return (
    <>
      {social.teams.length > 1 && <div className="lb-teams" role="group" aria-label="Team">{social.teams.map(t => <button key={t.team.id} className={`ui-chip${t === live ? ' is-active' : ''}`} aria-pressed={t === live} onClick={() => setPicked(t.team.id)}>{t.team.name}</button>)}</div>}
      <TeamBoard key={live.team.id} live={live} lv={lv} uid={uid} />
      <p className="lb-leave">Your XP, level and streak are shared with {social.teams.length > 1 ? 'your teams' : 'your team'}. <button onClick={() => { setTeamSharing(false).then(() => toast('You’ve left the team board')).catch(() => toast('Could not leave. Try again.', 'error')); }}>Leave the board</button></p>
    </>
  );
}

// ── Leagues ──
function Scale({ tier }: { tier: number }) {
  return (
    <ol className="lb-scale" aria-label="Leagues, lowest to highest">
      {LEAGUES.map(l => <li key={l.tier} className={l.tier === tier ? 'is-now' : l.tier < tier ? 'is-past' : ''} aria-current={l.tier === tier || undefined}><LeagueBadge tier={l.tier} size={48} locked={l.tier > tier} /><span>{l.name}</span></li>)}
    </ol>
  );
}

/** Only the people who run the site see this: every name in a league this week and last, with a way to take one down */
function StaffNames({ week, start }: { week: string; start: number }) {
  const toast = useToast();
  const [tier, setTier] = useState(start);
  const [rows, setRows] = useState<BoardRow[] | null>(null);
  const [removing, setRemoving] = useState<BoardRow | null>(null);
  useEffect(() => {
    let gone = false;
    setRows(null);
    Promise.all([week, shift(week, -7)].map(w => levelService.top(boardOf(w, tier), 200))).then(([now, last]) => {
      if (!gone) setRows([...now, ...last.filter(r => !now.some(n => n.pid === r.pid))]);
    }).catch(err => { console.error('Could not load the names:', err); if (!gone) { setRows([]); toast('The names didn’t load. Try again.', 'error'); } });
    return () => { gone = true; };
  }, [week, tier, toast]);
  const remove = async (r: BoardRow) => {
    setRemoving(null);
    try { await levelService.removeFromLeagues(week, r.pid); setRows(old => old?.filter(x => x.pid !== r.pid) ?? null); toast(`${r.name} is off the leagues`); }
    catch (err) { console.error(err); toast('Could not remove them. Try again.', 'error'); }
  };
  return (
    <section className="panel lb-board">
      <div className="panel-head"><div><h2>Names on the leagues</h2><p>Only staff see this. Names from this week and last week.</p></div></div>
      <div className="ui-segment lb-staff-tiers" role="group" aria-label="League">{LEAGUES.map((l, i) => <button key={l.name} className={i === tier ? 'is-active' : ''} aria-pressed={i === tier} onClick={() => setTier(i)}>{l.name}</button>)}</div>
      {!rows ? <div className="ui-skeleton" style={{ height: 120 }} /> : !rows.length ? <p className="ui-muted">No names in this league.</p> : (
        <ol className="lb-list is-league is-staff">
          {rows.map(r => (
            <li key={r.pid}>
              <BoardFace face={r.face} size={36} />
              <span className="lb-who"><b>{r.name}</b><span>{r.school || 'No school shown'}</span></span>
              <button className="ui-btn ui-btn-sm ui-btn-icon ui-btn-ghost" onClick={() => setRemoving(r)} aria-label={`Remove ${r.name} from the leagues`} title="Remove"><Trash2 size={16} /></button>
            </li>
          ))}
        </ol>
      )}
      {removing && <Dialog title={`Remove ${removing.name}?`} sub="Their entries come off and this account can’t join the leagues again." onClose={() => setRemoving(null)} onSubmit={() => void remove(removing)} foot={<><button type="button" className="ui-btn ui-btn-ghost" onClick={() => setRemoving(null)}>Cancel</button><button className="ui-btn ui-btn-ink">Remove</button></>}><p>{removing.school || 'No school shown'}, level {removing.level}</p></Dialog>}
    </section>
  );
}

function LeagueTab({ lv }: { lv: LevelView }) {
  const toast = useToast();
  const { currentUser } = useAuth();
  const { league, week, xp, moves } = lv.league, b = lv.me.board, on = inLeague(lv.me);
  const board = boardOf(week, league.tier), before = boardOf(shift(week, -7), league.tier);
  const [rows, setRows] = useState<BoardRow[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [rank, setRank] = useState<number | null>(null);
  const [champion, setChampion] = useState<BoardRow | null>(null);
  const [editing, setEditing] = useState(false);
  const [loads, setLoads] = useState(0);

  useEffect(() => {
    if (!on) return;
    let gone = false;
    setFailed(false);
    levelService.top(board).then(async list => {
      if (gone) return;
      setRows(list);
      setRank(b && xp && list.length >= 50 && !list.some(r => r.pid === b.pid) ? await levelService.rankOf(board, xp).catch(() => null) : null);
    }).catch(err => { console.error('Could not load the league:', err); if (!gone) setFailed(true); });
    return () => { gone = true; };
    // xp changes with every answer. The board is read when it opens and when asked.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, board, loads, b?.pid]);

  useEffect(() => {
    if (!on) return;
    let gone = false;
    setChampion(null);
    levelService.top(before, 1).then(([r]) => { if (!gone) setChampion(r ?? null); }).catch(err => console.error('Could not load last week’s winner:', err));
    return () => { gone = true; };
  }, [on, before]);

  // Your own row is always up to date, even before the board has heard about it
  const list = useMemo(() => {
    const others = (rows ?? []).filter(r => r.pid !== b?.pid);
    return (b?.name && xp ? [...others, { pid: b.pid, name: shownName({ name: b.name, short: !!b.short }), school: b.school ?? '', xp, level: lv.level.level, face: lv.me.face ?? 0 }] : others).sort((x, y) => y.xp - x.xp).slice(0, 50);
  }, [rows, b, xp, lv.level.level, lv.me.face]);

  const report = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('Report a league name')}&body=${encodeURIComponent(`${league.name} league, week of ${week}\nThe name on the board: \nWhat’s wrong with it: `)}`;
  const me = list.findIndex(r => r.pid === b?.pid), ahead = me > 0 ? list[me - 1] : null;

  return (
    <>
      <section className="lb-league" style={{ ['--lg' as string]: league.color, ['--lg-dark' as string]: league.dark }}>
        <LeagueBadge tier={league.tier} size={124} />
        <div>
          <h2>{league.name} league</h2>
          <p>{league.target > 0 ? 'Reach the target and you move up on Monday. You never move down.' : 'You’re in the top league. Now it’s about where you finish.'}</p>
          {league.target > 0 ? <>
            <span className="lv-tube is-ink" role="progressbar" aria-valuemin={0} aria-valuemax={league.target} aria-valuenow={Math.min(xp, league.target)} aria-label="Progress to the next league"><i style={{ width: `${Math.min(100, (xp / league.target) * 100)}%` }} /></span>
            <span className="lb-note ui-tnum">{moves ? <><b>Target reached.</b> You move up to {LEAGUES[league.tier + 1].name} on Monday.</> : <><b>{xp.toLocaleString()}</b> of {league.target.toLocaleString()} XP this week to reach {LEAGUES[league.tier + 1].name}</>}</span>
          </> : <span className="lb-note ui-tnum"><b>{xp.toLocaleString()} XP</b> this week</span>}
        </div>
        <span className="lb-left"><Timer size={16} />{daysLeft(week)}</span>
      </section>
      <Scale tier={league.tier} />

      {!on ? <LeagueForm lv={lv} league={league.name} onDone={() => setLoads(n => n + 1)} /> : editing ? <LeagueForm lv={lv} league={league.name} onDone={() => { setEditing(false); setLoads(n => n + 1); }} onCancel={() => setEditing(false)} /> : (
        <section className="panel lb-board">
          <div className="panel-head">
            <div><h2>{league.name} this week</h2><p>{ahead ? `${(ahead.xp - xp + 1).toLocaleString()} XP to pass ${ahead.name}${ahead.name.endsWith('.') ? '' : '.'}` : me === 0 && list.length > 1 ? 'You’re in first.' : 'Everyone here has the same target.'}{champion && ` ${champion.pid === b?.pid ? 'You' : `${champion.name}${champion.school && ` from ${champion.school}`}`} won last week with ${champion.xp.toLocaleString()} XP.`}</p></div>
            <span className="lb-head-act">
              <button className="ui-btn ui-btn-ghost ui-btn-sm" onClick={() => setEditing(true)}><Pencil size={15} /> Edit your name</button>
              <button className="ui-btn ui-btn-outline ui-btn-sm" onClick={() => setLoads(n => n + 1)}><RefreshCw size={15} /> Refresh</button>
            </span>
          </div>
          {failed ? <p className="ui-muted">The league didn’t load. Check your connection and refresh.</p> : !rows ? <div className="ui-skeleton" style={{ height: 200 }} /> : list.length ? <>
            {list.length > 2 && <Podium top={list.slice(0, 3).map(r => ({ id: r.pid, name: r.name, sub: r.school, face: r.face, xp: r.xp }))} />}
            <ol className="lb-list is-league">
              {list.map((r, i) => (
                <li key={r.pid} className={r.pid === b?.pid ? 'is-me' : ''}>
                  <span className="lb-place ui-tnum" data-p={i + 1}>{i + 1}</span>
                  <BoardFace face={r.face} size={44} />
                  <span className="lb-who"><b>{r.name}{r.pid === b?.pid && ' (you)'}</b><span>Level {r.level}{r.school && `, ${r.school}`}</span></span>
                  <span className="lb-xp ui-tnum"><b>{r.xp.toLocaleString()}</b> XP</span>
                </li>
              ))}
            </ol>
          </> : <div className="ui-empty"><LeagueBadge tier={league.tier} size={76} /><h3>Nobody’s on the board yet this week</h3><p>Earn some XP and the top spot is yours.</p><Link to="/practice" className="ui-btn ui-btn-ink">Start practicing</Link></div>}
          {rank && <p className="lb-foot"><Trophy size={16} />You’re {place(rank)} this week.</p>}
          {rows && list.length === 1 && me === 0 && <p className="lb-foot"><Users size={16} />Just you so far. The league is new, and it fills up as people join.</p>}
          <p className="lb-leave">Everyone signed in can see this board. <button onClick={() => { leaveLeague().then(() => { setRows(null); toast('You’ve left the league board'); }).catch(() => toast('Could not leave. Try again.', 'error')); }}>Leave the board</button> <a href={report}>Report a name</a></p>
        </section>
      )}
      {isAdmin(currentUser) && <StaffNames week={week} start={league.tier} />}
    </>
  );
}

// ── Duels ──
function DuelsTab({ lv, uid }: { lv: LevelView; uid: string }) {
  const social = useSocial();
  const navigate = useNavigate();
  const all = social.teams.flatMap(t => t.duels.map(d => ({ d, t, o: outcomeOf(d, uid) }))).sort((a, b) => Number(b.o === 'waiting') - Number(a.o === 'waiting') || b.d.at - a.d.at);
  const record = { w: lv.all.wins, p: lv.all.duels };
  const play = (d: Duel, name: string) => navigate('/rush', { state: { duel: { teamId: d.teamId, id: d.id, name } } });
  return (
    <>
      <section className="lb-duel-head">
        <Sticker name="duel" size={104} />
        <div><h2>Same questions, same clock</h2><p>Play a Question Rush, then send it to a teammate. They get the exact questions you had, in the same order, and one try to beat you.</p>
          <div className="lb-join-act"><Link to="/rush" className="ui-btn ui-btn-ink ui-btn-lg"><Zap size={17} fill="currentColor" /> Play a Rush</Link>{record.p > 0 && <span className="ui-tnum">{record.w} won of {record.p} played</span>}</div>
        </div>
      </section>
      {!social.ready ? <div className="ui-skeleton" style={{ height: 180 }} /> : all.length ? (
        <div className="lb-duels">
          {all.map(({ d, t, o }) => {
            const rival = d.from === uid ? d.to : d.from, name = nameIn(t, rival), mine = d.scores[uid], other = d.scores[rival], m = eventMeta(d.event);
            return (
              <article key={d.id} className={`lb-duel is-${o}`} style={{ ['--ev' as string]: m.color }}>
                <span className="lb-duel-ev"><m.icon size={18} />{m.name}</span>
                <div className="lb-duel-vs">
                  <span><b>You</b><em className="ui-tnum">{mine ? mine.score.toLocaleString() : '?'}</em></span>
                  <Swords size={22} />
                  <span><b>{name.split(' ')[0]}</b><em className="ui-tnum">{o === 'theirs' ? '?' : other?.score.toLocaleString() ?? '?'}</em></span>
                </div>
                {o === 'waiting' ? <button className="ui-btn ui-btn-ink" onClick={() => play(d, name)}>Take the duel</button>
                  : <span className="lb-duel-out">{o === 'theirs' ? `Waiting for ${name.split(' ')[0]}` : o === 'won' ? 'You won' : o === 'lost' ? `${name.split(' ')[0]} won` : 'A draw'}{(o === 'lost' || o === 'draw') && <button onClick={() => navigate('/rush', { state: { event: d.event, rival: { teamId: t.team.id, uid: rival, name } } })}>Rematch</button>}</span>}
              </article>
            );
          })}
        </div>
      ) : <div className="ui-empty lb-empty"><h3>No duels yet</h3><p>{social.teams.length ? 'Finish a Rush and pick a teammate to send it to.' : 'Duels are between teammates, so you’ll need a team first.'}</p>{!social.teams.length && <Link to="/teams" className="ui-btn ui-btn-outline">Open Team HQ</Link>}</div>}
    </>
  );
}

export default function Leaderboard() {
  const { currentUser } = useAuth();
  const uid = currentUser?.uid ?? '';
  const lv = useLevel();
  const social = useSocial();
  const [params, setParams] = useSearchParams();
  const [faces, setFaces] = useState(false);
  const asked = params.get('tab');
  // No team: the leagues are the board that has something to show
  const tab: Tab = asked === 'team' || asked === 'leagues' || asked === 'duels' ? asked : social.ready && !social.teams.length ? 'leagues' : 'team';
  const waiting = social.teams.reduce((n, t) => n + t.duels.filter(d => outcomeOf(d, uid) === 'waiting').length, 0);

  if (!lv.ready) return <PageLoadingScreen loading label="Adding up the week" />;
  return (
    <div className="ui-page lb">
      <PageHead icon={Trophy} title="Leaderboard" actions={(lv.me.team || lv.me.board?.on) && <button className="ui-btn ui-btn-outline lb-face-btn" aria-expanded={faces} onClick={() => setFaces(f => !f)}><BoardFace face={lv.me.face ?? 0} size={28} />Change face</button>}>XP earned this week. Everyone starts from zero on Monday.</PageHead>
      {faces && <Faces lv={lv} onClose={() => setFaces(false)} />}
      <div className="ui-segment lb-tabs" role="tablist" aria-label="Boards">
        {([['team', 'Your team'], ['leagues', 'Leagues'], ['duels', 'Duels']] as [Tab, string][]).map(([id, label]) => <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'is-active' : ''} onClick={() => setParams({ tab: id }, { replace: true })}>{label}{id === 'duels' && waiting > 0 && <span className="lb-badge">{waiting}</span>}</button>)}
      </div>
      <div className="lb-body" role="tabpanel">
        {tab === 'team' ? <TeamTab lv={lv} uid={uid} /> : tab === 'leagues' ? <LeagueTab lv={lv} /> : <DuelsTab lv={lv} uid={uid} />}
      </div>
    </div>
  );
}
