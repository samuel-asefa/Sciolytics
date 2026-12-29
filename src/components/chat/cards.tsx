import { Link } from 'react-router-dom';
import { Check, FileText } from 'lucide-react';
import EventArt from '../EventArt';
import { ruleEvent } from '../../lib/ruleEvents';
import type { ChatMessage, LinkCard } from '../../services/chatService';
import { useView } from './view';

const WORDS = {
  guide: { sub: 'Event guide', go: 'Open guide', to: (id: string) => `/wiki/${id}` },
  rules: { sub: '2027 rules', go: 'Open rules', to: (id: string) => `/rules/${id}` },
  cards: { sub: 'Flashcards', go: 'Study', to: (id: string) => `/flashcards/${id}` },
};

/** A guide, rule sheet, flashcard deck or test shared in a message. */
export function SharedCard({ link, test }: { link?: LinkCard; test?: { id: string; title?: string } }) {
  if (test) {
    return (
      <Link className="ch-card" to={`/test/${test.id}`}>
        <span className="ch-card-art"><FileText size={22} /></span>
        <span className="ch-card-text"><b>{test.title || 'Practice test'}</b><span>Practice test</span></span>
        <span className="ch-card-go">Take test</span>
      </Link>
    );
  }
  if (!link) return null;
  const event = ruleEvent(link.id) ?? (link.type === 'rules' && link.id === 'general' ? { name: 'General rules', slug: '', color: 'var(--primary-color)' } : undefined);
  if (!event) return null;
  const w = WORDS[link.type];
  return (
    <Link className="ch-card" to={w.to(link.id)} style={{ ['--ev' as string]: event.color }}>
      <span className="ch-card-art is-event">{event.slug ? <EventArt slug={event.slug} /> : <FileText size={22} />}</span>
      <span className="ch-card-text"><b>{event.name}</b><span>{w.sub}</span></span>
      <span className="ch-card-go">{w.go}</span>
    </Link>
  );
}

export function PollCard({ m }: { m: ChatMessage }) {
  const { me, vote, person } = useView();
  const votes = Object.entries(m.votes ?? {});
  const voters = votes.filter(([, v]) => v.length).length;
  const mine = m.votes?.[me] ?? [];
  const counts = m.poll!.options.map((_, i) => votes.filter(([, v]) => v.includes(i)));
  const top = Math.max(1, ...counts.map(c => c.length));
  return (
    <div className="ch-poll" role="group" aria-label="Poll">
      {m.poll!.options.map((o, i) => {
        const on = mine.includes(i), n = counts[i].length;
        return (
          <button key={i} className={`ch-poll-row${on ? ' is-mine' : ''}`} aria-pressed={on} onClick={() => vote(m, i)} title={counts[i].map(([u]) => person(u).name).join(', ') || 'No votes yet'}>
            <span className="ch-poll-fill" style={{ ['--share' as string]: voters ? n / Math.max(voters, top) : 0 }} />
            <span className={`ch-poll-mark${m.poll!.many ? ' is-many' : ''}`}>{on && <Check size={12} strokeWidth={3} />}</span>
            <span className="ch-poll-label">{o}</span>
            <span className="ch-poll-count ui-tnum">{n}</span>
          </button>
        );
      })}
      <p>{voters === 0 ? 'No votes yet' : `${voters} ${voters === 1 ? 'person' : 'people'} voted`}{m.poll!.many ? ' · choose as many as you like' : ''}</p>
    </div>
  );
}
