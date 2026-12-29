import { useMemo, useState } from 'react';
import { FileText, Globe, Plus, Search, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Dialog } from '../Dialog';
import EventArt from '../EventArt';
import { RULE_EVENTS } from '../../lib/ruleEvents';
import { GENERAL, type Channel, type ChannelKind, type Poll } from '../../services/chatService';
import type { CustomTest } from '../../services/firestoreService';
import type { Attachment } from './Composer';

const slug = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-/, '').slice(0, 40);

export function ChannelDialog({ channel, channels, moderator, onSave, onDelete, onClose }: {
  channel?: Channel; channels: Channel[]; moderator: boolean;
  onSave: (c: { name: string; topic: string; kind: ChannelKind; event?: string }) => Promise<void>;
  onDelete?: () => void; onClose: () => void;
}) {
  const [name, setName] = useState(channel?.name ?? '');
  const [topic, setTopic] = useState(channel?.topic ?? '');
  const [kind, setKind] = useState<ChannelKind>(channel?.kind ?? 'chat');
  const [event, setEvent] = useState(channel?.event ?? '');
  const [busy, setBusy] = useState(false);
  const general = channel?.id === GENERAL;
  const clean = slug(name).replace(/-$/, '');
  const taken = channels.some(c => c.id !== channel?.id && c.name === clean);
  const save = async () => {
    if (!clean || taken || busy) return;
    setBusy(true);
    try { await onSave({ name: clean, topic: topic.trim(), kind, event: event || undefined }); } finally { setBusy(false); }
  };
  return (
    <Dialog title={channel ? `Edit #${channel.name}` : 'New channel'} sub={channel ? undefined : 'Everyone on the team can see it.'} onClose={onClose} onSubmit={save}
      foot={<>
        {onDelete && <button type="button" className="ui-btn ui-btn-ghost ch-danger" onClick={onDelete}><Trash2 size={16} /> Delete</button>}
        <button type="button" className="ui-btn ui-btn-ghost" onClick={onClose}>Cancel</button>
        <button className="ui-btn ui-btn-ink" disabled={!clean || taken || busy}>{channel ? 'Save' : 'Create channel'}</button>
      </>}>
      {!general && (
        <>
          <label><span className="ui-label">About an event (optional)</span>
            <select className="ui-input" value={event} onChange={e => {
              const next = RULE_EVENTS.find(x => x.wikiId === e.target.value);
              const old = RULE_EVENTS.find(x => x.wikiId === event);
              setEvent(e.target.value);
              if (next && (!name || (old && name === slug(old.name)))) setName(slug(next.name));
            }}>
              <option value="">No event</option>
              {[...RULE_EVENTS].sort((a, b) => a.name.localeCompare(b.name)).map(e => <option key={e.wikiId} value={e.wikiId}>{e.name}</option>)}
            </select>
          </label>
          <label><span className="ui-label">Name</span>
            <span className="ch-name-input"><i>#</i><input className="ui-input" autoFocus value={name} onChange={e => setName(slug(e.target.value))} placeholder="build-team" maxLength={40} aria-invalid={taken} /></span>
          </label>
          {taken && <p className="dlg-note is-bad" role="alert">There’s already a #{clean}.</p>}
        </>
      )}
      <label><span className="ui-label">What it’s for (optional)</span><input className="ui-input" autoFocus={general} value={topic} onChange={e => setTopic(e.target.value)} maxLength={250} placeholder="Practice times and rides" /></label>
      {moderator && !general && (
        <label className="ch-switch"><span><b>Announcements only</b><span>Captains and managers post. Everyone can react and reply.</span></span>
          <input type="checkbox" className="ui-switch" checked={kind === 'news'} onChange={e => setKind(e.target.checked ? 'news' : 'chat')} />
        </label>
      )}
    </Dialog>
  );
}

export function PollDialog({ onSend, onClose }: { onSend: (question: string, poll: Poll) => void; onClose: () => void }) {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [many, setMany] = useState(false);
  const filled = options.map(o => o.trim()).filter(Boolean);
  const ok = question.trim() && filled.length > 1;
  return (
    <Dialog title="New poll" onClose={onClose} onSubmit={() => { if (ok) onSend(question.trim(), { options: filled, many }); }}
      foot={<><button type="button" className="ui-btn ui-btn-ghost" onClick={onClose}>Cancel</button><button className="ui-btn ui-btn-ink" disabled={!ok}>Post poll</button></>}>
      <label><span className="ui-label">Question</span><input className="ui-input" autoFocus value={question} onChange={e => setQuestion(e.target.value)} maxLength={300} placeholder="When should we practice?" /></label>
      <div><span className="ui-label">Options</span>
        <div className="ch-options">
          {options.map((o, i) => (
            <span key={i}>
              <input className="ui-input" value={o} maxLength={100} placeholder={`Option ${i + 1}`} aria-label={`Option ${i + 1}`} onChange={e => setOptions(l => l.map((x, n) => (n === i ? e.target.value : x)))} />
              {options.length > 2 && <button type="button" className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={() => setOptions(l => l.filter((_, n) => n !== i))} aria-label={`Remove option ${i + 1}`}><X size={16} /></button>}
            </span>
          ))}
          {options.length < 10 && <button type="button" className="ui-btn ui-btn-soft ui-btn-sm" onClick={() => setOptions(l => [...l, ''])}><Plus size={16} /> Add an option</button>}
        </div>
      </div>
      <label className="ch-switch"><span><b>Let people pick more than one</b></span><input type="checkbox" className="ui-switch" checked={many} onChange={e => setMany(e.target.checked)} /></label>
    </Dialog>
  );
}

const KINDS = [{ id: 'test', label: 'My tests' }, { id: 'guide', label: 'Guides' }, { id: 'rules', label: 'Rules' }, { id: 'cards', label: 'Flashcards' }] as const;

export function ShareDialog({ division, tests, onPick, onClose }: { division: string; tests: CustomTest[] | null; onPick: (a: Attachment, makePublic?: CustomTest) => void; onClose: () => void }) {
  const [kind, setKind] = useState<(typeof KINDS)[number]['id']>('test');
  const [q, setQ] = useState('');
  const words = q.trim().toLowerCase();
  const events = useMemo(() => RULE_EVENTS.filter(e => e.divisions.includes(division as 'B' | 'C')).sort((a, b) => a.name.localeCompare(b.name)), [division]);
  const shown = events.filter(e => e.name.toLowerCase().includes(words) && (kind === 'rules' || e.number > 0));
  const mine = (tests ?? []).filter(t => t.id && (t.title || '').toLowerCase().includes(words));
  return (
    <Dialog title="Share with the channel" onClose={onClose}>
      <div className="ui-segment dlg-segment">{KINDS.map(k => <button key={k.id} type="button" className={kind === k.id ? 'is-active' : ''} onClick={() => setKind(k.id)}>{k.label}</button>)}</div>
      <label className="ui-search ch-share-search"><Search size={17} aria-hidden="true" /><input className="ui-input" autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder={kind === 'test' ? 'Search your tests' : 'Search events'} aria-label="Search" /></label>
      <div className="ch-share">
        {kind === 'test' ? (
          tests === null ? <div className="ui-skeleton" style={{ height: 120, borderRadius: 12 }} />
          : mine.length ? mine.map(t => (
            <button key={t.id} type="button" onClick={() => onPick({ test: { id: t.id!, title: t.title || 'Untitled test' } }, t.isPublic ? undefined : t)}>
              <span className="ch-card-art"><FileText size={20} /></span><span><b>{t.title || 'Untitled test'}</b><span>{t.questions?.length ?? 0} questions{t.isPublic ? '' : ' · private'}</span></span>
            </button>
          )) : <p className="ch-share-none">{tests.length ? 'No test by that name.' : <>You haven’t made a test yet. <Link to="/create">Create one</Link></>}</p>
        ) : shown.length ? shown.map(e => (
          <button key={e.wikiId} type="button" onClick={() => onPick({ link: { type: kind, id: e.wikiId } })} style={{ ['--ev' as string]: e.color }}>
            <span className="ch-card-art is-event"><EventArt slug={e.slug} /></span><span><b>{e.name}</b><span>{e.category}</span></span>
          </button>
        )) : <p className="ch-share-none">No event by that name.</p>}
      </div>
      {kind === 'test' && mine.some(t => !t.isPublic) && <p className="dlg-note"><Globe size={18} aria-hidden="true" /> Sharing a private test makes it public, so it will also be listed in Community.</p>}
    </Dialog>
  );
}

const REASONS = ['Bullying or harassment', 'Threats or talk of self-harm', 'Sexual content', 'Private information', 'Spam', 'Something else'];

export function ReportDialog({ name, onSend, onClose }: { name: string; onSend: (reason: string) => void; onClose: () => void }) {
  const [reason, setReason] = useState('');
  const [note, setNote] = useState('');
  return (
    <Dialog title="Report this message" sub={`From ${name}`} onClose={onClose} onSubmit={() => { if (reason) onSend(note.trim() ? `${reason}: ${note.trim()}` : reason); }}
      foot={<><button type="button" className="ui-btn ui-btn-ghost" onClick={onClose}>Cancel</button><button className="ui-btn ui-btn-ink" disabled={!reason}>Send report</button></>}>
      <div className="ch-reasons">{REASONS.map(r => <label key={r}><input type="radio" name="reason" checked={reason === r} onChange={() => setReason(r)} />{r}</label>)}</div>
      <label><span className="ui-label">Anything to add? (optional)</span><textarea className="ui-input" rows={2} maxLength={400} value={note} onChange={e => setNote(e.target.value)} /></label>
      <p className="dlg-note">Your report goes to the people who manage this team, with your name. If it’s about them, or someone is in danger, tell an adult you trust. You can also <Link to="/contact">write to us</Link>.</p>
    </Dialog>
  );
}
