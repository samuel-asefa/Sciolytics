import { useState } from 'react';
import { HandHeart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { PageHead } from '../components/PageHead';
import Sticker, { type StickerName } from '../components/Sticker';
import { SUPPORT_EMAIL } from '../lib/site';
import './Info.css';

const ROLES: { id: string; sticker: StickerName; title: string; desc: string }[] = [
  { id: 'Question and wiki writer', sticker: 'questions', title: 'Questions and wiki', desc: 'Write test questions and event pages for events you know well' },
  { id: 'Developer', sticker: 'builder', title: 'Code', desc: 'React, TypeScript and Firebase' },
  { id: 'Designer', sticker: 'notes', title: 'Design', desc: 'Interface, illustration and diagrams for questions' },
  { id: 'Outreach', sticker: 'team', title: 'Outreach', desc: 'Get it in front of teams that need it' },
];
const HOURS = ['1–3 hours', '3–5 hours', '5–10 hours', '10+ hours'];
const LIMIT = 50;
const words = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0);

export default function JoinUs() {
  const { currentUser } = useAuth();
  const [role, setRole] = useState(ROLES[0].id);
  const [f, setF] = useState({ name: currentUser?.displayName ?? '', contact: '', hours: HOURS[0], experience: '', why: '' });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF(v => ({ ...v, [k]: e.target.value }));
  const over = words(f.experience) > LIMIT || words(f.why) > LIMIT;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${f.name}\nBest way to reach me: ${f.contact || 'this email'}\nRole: ${role}\nHours a week: ${f.hours}\n\nExperience\n${f.experience || '-'}\n\nWhy I want to join\n${f.why}`;
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Joining Sciolytics: ${role}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="ui-page info info-narrow">
      <PageHead icon={HandHeart} title="Join the team">Sciolytics is built by high school and college students who compete in Science Olympiad.</PageHead>
      <form onSubmit={send} className="info-join">
        <div className="info-roles" role="radiogroup" aria-label="Role">
          {ROLES.map(r => (
            <button type="button" key={r.id} role="radio" aria-checked={role === r.id} className={role === r.id ? 'is-on' : ''} onClick={() => setRole(r.id)}>
              <Sticker name={r.sticker} size={56} /><b>{r.title}</b><span>{r.desc}</span>
            </button>
          ))}
        </div>
        <div className="panel info-form">
          <div className="info-two">
            <label><span className="ui-label">Name</span><input className="ui-input" required value={f.name} onChange={set('name')} autoComplete="name" /></label>
            <label><span className="ui-label">Discord or other contact <span className="ui-muted">(optional)</span></span><input className="ui-input" value={f.contact} onChange={set('contact')} /></label>
          </div>
          <div>
            <span className="ui-label">Time you can give each week</span>
            <div className="info-row">{HOURS.map(h => <button type="button" key={h} className={`ui-chip${f.hours === h ? ' is-active' : ''}`} aria-pressed={f.hours === h} onClick={() => setF(v => ({ ...v, hours: h }))}>{h}</button>)}</div>
          </div>
          <label><span className="ui-label">Relevant experience <span className={words(f.experience) > LIMIT ? 'info-over' : 'ui-muted'}>{words(f.experience)}/{LIMIT} words</span></span><textarea className="ui-input" rows={3} value={f.experience} onChange={set('experience')} placeholder="Link your GitHub, past projects or tests you’ve written" /></label>
          <label><span className="ui-label">Why do you want to join? <span className={words(f.why) > LIMIT ? 'info-over' : 'ui-muted'}>{words(f.why)}/{LIMIT} words</span></span><textarea className="ui-input" rows={3} required value={f.why} onChange={set('why')} placeholder="Yes, it’s a résumé line. What else interests you about it?" /></label>
          <div className="info-row"><button className="ui-btn ui-btn-ink ui-btn-lg" disabled={over}>Open in email</button><span className="ui-muted">Sends from your own mail app</span></div>
        </div>
      </form>
    </div>
  );
}
