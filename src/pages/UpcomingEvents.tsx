import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, ChevronLeft, ChevronRight, Plus, Trash2, X } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { useToast } from '../components/Toast';
import Bunsen from '../components/Bunsen';
import './UpcomingEvents.css';
import { useAuth } from '../contexts/AuthContext';
import { firestoreService, type TeamEvent, type Team } from '../services/firestoreService';

const EVENT_COLORS = [
  { label: 'Blue', value: '#1f78c8' },
  { label: 'Green', value: '#1e8a4c' },
  { label: 'Red', value: '#cf3535' },
  { label: 'Purple', value: '#7a4fe0' },
  { label: 'Orange', value: '#c7560b' },
  { label: 'Pink', value: '#c92f7c' },
];

const longDate = (d: string) => new Date(`${d}T12:00`).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

export default function UpcomingEvents() {
  const toast = useToast();
  const { currentUser } = useAuth();
  const uid = currentUser?.uid ?? '';

  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');

  const [teams, setTeams] = useState<Team[]>([]);
  const [activeTeam, setActiveTeam] = useState<Team | null>(null);
  const [events, setEvents] = useState<TeamEvent[]>([]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [addDate, setAddDate] = useState('');
  const [addTitle, setAddTitle] = useState('');
  const [addDesc, setAddDesc] = useState('');
  const [addColor, setAddColor] = useState(EVENT_COLORS[0].value);

  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  useEffect(() => {
    if (!uid) return;
    firestoreService.getUserTeams(uid).then(ts => {
      setTeams(ts);
      if (ts.length > 0) setActiveTeam(ts[0]);
    }).catch(console.error);
  }, [uid]);

  useEffect(() => {
    if (!activeTeam) return;
    firestoreService.getTeamEvents(activeTeam.id).then(setEvents).catch(console.error);
  }, [activeTeam]);

  const month = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const year = currentDate.getFullYear();
  const monthIdx = currentDate.getMonth();
  const firstDay = new Date(year, monthIdx, 1).getDay();
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, monthIdx, 0).getDate();

  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const days: { day: number; dateStr: string; isCurrentMonth: boolean; isToday: boolean }[] = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    const d = daysInPrevMonth - i;
    const m = monthIdx === 0 ? 12 : monthIdx;
    const y = monthIdx === 0 ? year - 1 : year;
    days.push({ day: d, dateStr: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`, isCurrentMonth: false, isToday: false });
  }
  for (let i = 1; i <= daysInMonth; i++) {
    const ds = `${year}-${String(monthIdx + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
    days.push({ day: i, dateStr: ds, isCurrentMonth: true, isToday: ds === todayStr });
  }
  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {
    const m = monthIdx + 2 > 12 ? 1 : monthIdx + 2;
    const y = monthIdx + 2 > 12 ? year + 1 : year;
    days.push({ day: i, dateStr: `${y}-${String(m).padStart(2, '0')}-${String(i).padStart(2, '0')}`, isCurrentMonth: false, isToday: false });
  }

  const eventsOnDate = (dateStr: string) => events.filter(e => e.date === dateStr);

  const navigateMonth = (dir: 'prev' | 'next') => {
    setCurrentDate(new Date(year, monthIdx + (dir === 'next' ? 1 : -1), 1));
  };

  const openAdd = (date: string) => { setAddDate(date); setShowAddModal(true); };

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTeam || !addTitle.trim() || !addDate) return;
    try {
      const created = await firestoreService.addTeamEvent(activeTeam.id, { title: addTitle.trim(), date: addDate, description: addDesc, color: addColor, createdBy: uid });
      setEvents(prev => [...prev, created]);
      setShowAddModal(false);
      setAddTitle(''); setAddDesc('');
      toast('Added to the team calendar');
    } catch (err) {
      console.error(err);
      toast('Could not add that. You may not have permission on this team.', 'error');
    }
  };

  const handleDeleteEvent = async (ev: TeamEvent) => {
    if (!activeTeam || !ev.id) return;
    try {
      await firestoreService.deleteTeamEvent(activeTeam.id, ev.id);
      setEvents(prev => prev.filter(x => x.id !== ev.id));
    } catch (err) {
      console.error(err);
      toast('Could not remove that. You may not have permission on this team.', 'error');
    }
  };

  const upcomingEvents = [...events]
    .filter(e => e.date >= todayStr)
    .sort((a, b) => a.date.localeCompare(b.date));

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const rows = selectedDay ? eventsOnDate(selectedDay) : upcomingEvents;
  const list = (
    <div className="cal-list">
      {rows.map(ev => (
        <article key={ev.id} className="cal-row" style={{ ['--ev' as string]: ev.color || 'var(--primary-color)' }}>
          <span className="cal-date"><b className="ui-tnum">{Number(ev.date.slice(8))}</b>{new Date(`${ev.date}T12:00`).toLocaleDateString(undefined, { month: 'short' })}</span>
          <span className="cal-row-main"><b>{ev.title}</b><span>{ev.description || longDate(ev.date)}</span></span>
          <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={() => handleDeleteEvent(ev)} aria-label={`Remove ${ev.title}`}><Trash2 size={16} /></button>
        </article>
      ))}
    </div>
  );

  return (
    <div className="ui-page">
      <PageHead
        icon={CalendarDays}
        title="Upcoming events"
        actions={activeTeam && <button className="ui-btn ui-btn-ink" onClick={() => openAdd(selectedDay ?? todayStr)}><Plus size={16} /> Add event</button>}
      >
        {activeTeam ? `The shared calendar for ${activeTeam.name}.` : 'A calendar your whole team shares.'}
      </PageHead>

      {!activeTeam ? (
        <div className="ui-empty cal-empty">
          <Bunsen size={120} mood="think" />
          <h3>You’re not on a team yet</h3>
          <p>Join one with your captain’s code, or start your own. Tournaments and practices you add show up here for everyone.</p>
          <Link to="/teams" className="ui-btn ui-btn-ink ui-btn-lg">Go to teams</Link>
        </div>
      ) : (
        <>
          <div className="cal-bar">
            <div className="cal-month">
              <button className="ui-btn ui-btn-outline ui-btn-sm ui-btn-icon" onClick={() => navigateMonth('prev')} aria-label="Previous month"><ChevronLeft size={17} /></button>
              <button className="ui-btn ui-btn-outline ui-btn-sm ui-btn-icon" onClick={() => navigateMonth('next')} aria-label="Next month"><ChevronRight size={17} /></button>
              <h2>{month}</h2>
            </div>
            {teams.length > 1 && <select className="ui-input cal-team" value={activeTeam.id} onChange={e => { setActiveTeam(teams.find(t => t.id === e.target.value) ?? null); setSelectedDay(null); }} aria-label="Team">{teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</select>}
            <div className="ui-segment"><button className={viewMode === 'calendar' ? 'is-active' : ''} onClick={() => setViewMode('calendar')}>Month</button><button className={viewMode === 'list' ? 'is-active' : ''} onClick={() => { setViewMode('list'); setSelectedDay(null); }}>List</button></div>
          </div>

          {viewMode === 'calendar' && (
            <div className="cal">
              {weekDays.map(d => <span key={d} className="cal-dow">{d}</span>)}
              {days.map((d, i) => {
                const evs = eventsOnDate(d.dateStr);
                return (
                  <button key={i} className={`cal-day${d.isCurrentMonth ? '' : ' is-out'}${d.isToday ? ' is-today' : ''}${selectedDay === d.dateStr ? ' is-on' : ''}`} onClick={() => (evs.length ? setSelectedDay(selectedDay === d.dateStr ? null : d.dateStr) : openAdd(d.dateStr))} aria-label={`${longDate(d.dateStr)}, ${evs.length ? `${evs.length} event${evs.length === 1 ? '' : 's'}` : 'add an event'}`}>
                    <b className="ui-tnum">{d.day}</b>
                    {evs.slice(0, 2).map(ev => <span key={ev.id} style={{ background: ev.color || 'var(--primary-color)' }}>{ev.title}</span>)}
                    {evs.length > 2 && <em>{evs.length - 2} more</em>}
                  </button>
                );
              })}
            </div>
          )}

          <div className="section-head cal-head"><h2>{selectedDay ? longDate(selectedDay) : 'Coming up'}</h2>{selectedDay && <button className="ui-btn ui-btn-ghost ui-btn-sm" onClick={() => setSelectedDay(null)}>Show all</button>}</div>
          {rows.length ? list : <p className="ui-muted">Nothing scheduled. Pick a day to add the first event.</p>}
        </>
      )}

      {showAddModal && (
        <div className="ui-modal-backdrop" onMouseDown={() => setShowAddModal(false)}>
          <form className="ui-modal cal-modal" onMouseDown={e => e.stopPropagation()} onSubmit={handleAddEvent} role="dialog" aria-label="Add event">
            <div className="cal-modal-head"><h3>Add event</h3><button type="button" className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={() => setShowAddModal(false)} aria-label="Close"><X size={17} /></button></div>
            <label><span className="ui-label">Name</span><input className="ui-input" autoFocus required value={addTitle} onChange={e => setAddTitle(e.target.value)} placeholder="Regionals, build night, practice test" /></label>
            <label><span className="ui-label">Date</span><input className="ui-input" type="date" required value={addDate} onChange={e => setAddDate(e.target.value)} /></label>
            <label><span className="ui-label">Details <span className="ui-muted">(optional)</span></span><textarea className="ui-input" rows={3} value={addDesc} onChange={e => setAddDesc(e.target.value)} /></label>
            <div className="cal-colors" role="radiogroup" aria-label="Color">{EVENT_COLORS.map(c => <button type="button" key={c.value} role="radio" aria-checked={addColor === c.value} aria-label={c.label} className={addColor === c.value ? 'is-on' : ''} style={{ background: c.value }} onClick={() => setAddColor(c.value)} />)}</div>
            <button className="ui-btn ui-btn-ink ui-btn-lg">Add event</button>
          </form>
        </div>
      )}
    </div>
  );
}
