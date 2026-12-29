import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowLeft, Check, Search, Trash2, X } from 'lucide-react';
import Bunsen from '../Bunsen';
import { useToast } from '../Toast';
import { chatService, plainText, type Channel, type ChatMessage, type Report } from '../../services/chatService';
import Composer, { type Attachment, type ComposerHandle } from './Composer';
import { MessageText } from './format';
import Message, { Avatar } from './Message';
import { ago, centerIn, sameDay, dayName, useView } from './view';

function Panel({ title, sub, onClose, children }: { title: string; sub?: string; onClose: () => void; children: ReactNode }) {
  return (
    <aside className="ch-side" aria-label={title}>
      <header className="ch-side-head">
        <button className="ch-back" onClick={onClose} aria-label="Back"><ArrowLeft size={20} /></button>
        <div><h3>{title}</h3>{sub && <p>{sub}</p>}</div>
        <button className="ch-x" onClick={onClose} aria-label={`Close ${title.toLowerCase()}`}><X size={18} /></button>
      </header>
      {children}
    </aside>
  );
}

const Nothing = ({ mood = 'sleep', title, text }: { mood?: 'sleep' | 'think' | 'cheer'; title: string; text: string }) =>
  <div className="ch-none"><Bunsen size={72} mood={mood} /><h4>{title}</h4><p>{text}</p></div>;

/** A message as it appears in pins, search and threads: who, when, and a click to go there. */
function Hit({ m, mark, foot, onOpen }: { m: ChatMessage; mark?: string; foot?: string; onOpen: () => void }) {
  const v = useView();
  const who = v.person(m.authorId, m.authorName);
  const text = plainText(m.content, v.format.names);
  const i = mark ? text.toLowerCase().indexOf(mark) : -1;
  const from = Math.max(0, i - 60);
  return (
    <button className="ch-hit" onClick={onOpen}>
      <Avatar uid={m.authorId} name={who.name} size={28} />
      <span className="ch-hit-body">
        <span className="ch-hit-head"><b>{m.deletedAt ? 'Deleted message' : who.name}</b><time>{ago(m.timestamp.toMillis())}</time></span>
        <span className="ch-hit-text">{i < 0 ? text || m.customTestTitle || 'Shared a page' : <>{from > 0 && '…'}{text.slice(from, i)}<mark>{text.slice(i, i + mark!.length)}</mark>{text.slice(i + mark!.length)}</>}</span>
        {foot && <span className="ch-hit-foot">{foot}</span>}
      </span>
    </button>
  );
}

export function ThreadPanel({ id, lit, channels, editor, onClose, onReply, onShare }: {
  id: string; lit: string | null; channels: Channel[]; editor: (m: ChatMessage) => ReactNode; onClose: () => void;
  onReply: (text: string, extra: Attachment, parent: ChatMessage) => void; onShare: (to: ComposerHandle | null) => void;
}) {
  const v = useView();
  const [data, setData] = useState<{ top: ChatMessage | null; replies: ChatMessage[] } | null>(null);
  const [failed, setFailed] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const composer = useRef<ComposerHandle>(null);
  useEffect(() => chatService.watchThread(v.team.id, v.channel.id, id, (top, replies) => setData({ top, replies }), () => setFailed(true)), [v.team.id, v.channel.id, id]);

  const n = data?.replies.length ?? 0;
  const ready = !!data?.top;
  useEffect(() => { if (n && !lit) scroller.current?.scrollTo(0, scroller.current.scrollHeight); }, [n, lit]);
  useEffect(() => { if (ready && window.matchMedia('(hover: hover)').matches) composer.current?.focus(); }, [ready]);
  useEffect(() => { if (lit && n) centerIn(scroller.current, scroller.current?.querySelector(`[data-id="${CSS.escape(lit)}"]`)); }, [lit, n]);

  return (
    <Panel title="Thread" sub={`#${v.channel.name}`} onClose={onClose}>
      <div className="ch-side-scroll" ref={scroller}>
        {failed ? <Nothing mood="think" title="Couldn’t load the thread" text="Check your connection and open it again." />
          : !data ? <div className="ch-loading"><div><span className="ui-skeleton" /><span><span className="ui-skeleton" style={{ width: 120 }} /><span className="ui-skeleton" /></span></div></div>
          : !data.top ? <Nothing title="This message was deleted" text="Its replies went with it." /> : (
            <>
              <Message m={data.top} head inThread editor={editor(data.top)} />
              <div className="ch-day is-count"><span>{n === 0 ? 'No replies yet' : `${n} ${n === 1 ? 'reply' : 'replies'}`}</span></div>
              {data.replies.map((m, i) => {
                const prev = data.replies[i - 1], at = m.timestamp.toMillis(), before = prev?.timestamp.toMillis();
                return <Message key={m.id} m={m} inThread lit={lit === m.id} editor={editor(m)} head={!prev || prev.authorId !== m.authorId || at - before > 300000 || !sameDay(at, before)} />;
              })}
            </>
          )}
      </div>
      {data?.top && (
        <div className="ch-foot">
          <Composer ref={composer} label="Reply" placeholder="Reply" draftKey={`${v.team.id}/${v.channel.id}/${id}`} people={v.people} channels={channels} me={v.me} onSend={(t, x) => onReply(t, x, data.top!)} onShare={() => onShare(composer.current)} />
        </div>
      )}
    </Panel>
  );
}

export function PinsPanel({ version, onClose, onJump }: { version: number; onClose: () => void; onJump: (id: string) => void }) {
  const v = useView();
  const [list, setList] = useState<ChatMessage[] | null>(null);
  useEffect(() => { chatService.pinned(v.team.id, v.channel.id).then(setList, () => setList([])); }, [v.team.id, v.channel.id, version]);
  return (
    <Panel title="Pinned" sub={`#${v.channel.name}`} onClose={onClose}>
      <div className="ch-side-scroll">
        {!list ? <div className="ui-skeleton ch-side-skel" /> : list.length === 0 ? <Nothing title="Nothing pinned" text="Pin practice times, packing lists and links people keep asking for." />
          : list.map(m => (
            <div key={m.id} className="ch-pinned">
              <div className="ch-hit-head"><Avatar uid={m.authorId} name={v.person(m.authorId, m.authorName).name} size={24} /><b>{v.person(m.authorId, m.authorName).name}</b><time>{dayName(m.timestamp.toMillis())}</time></div>
              {m.content ? <MessageText content={m.content} ctx={v.format} /> : <p>{m.customTestTitle ?? 'Shared a page'}</p>}
              <button className="ui-btn ui-btn-soft ui-btn-sm" onClick={() => onJump(m.id)}>Go to message</button>
            </div>
          ))}
      </div>
    </Panel>
  );
}

export function ThreadsPanel({ onClose }: { onClose: () => void }) {
  const v = useView();
  const [list, setList] = useState<ChatMessage[] | null>(null);
  useEffect(() => { chatService.threads(v.team.id, v.channel.id).then(setList, () => setList([])); }, [v.team.id, v.channel.id]);
  return (
    <Panel title="Threads" sub={`#${v.channel.name}`} onClose={onClose}>
      <div className="ch-side-scroll">
        {!list ? <div className="ui-skeleton ch-side-skel" /> : list.length === 0 ? <Nothing title="No threads yet" text="Reply to a message in a thread to keep side talk out of the channel." />
          : list.map(m => <Hit key={m.id} m={m} onOpen={() => v.openThread(m)} foot={`${m.replyCount} ${m.replyCount === 1 ? 'reply' : 'replies'}, last ${ago(m.lastReplyAt!.toMillis())}`} />)}
      </div>
    </Panel>
  );
}

export function SearchPanel({ list, more, loadOlder, onClose, onJump }: { list: ChatMessage[]; more: boolean; loadOlder: (n?: number) => Promise<number | null>; onClose: () => void; onJump: (id: string) => void }) {
  const v = useView();
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const words = q.trim().toLowerCase();
  const hits = useMemo(() => (words.length < 2 ? [] : list.filter(m => !m.deletedAt && !v.hidden[m.authorId]
    && `${plainText(m.content, v.format.names)} ${m.customTestTitle ?? ''} ${v.person(m.authorId, m.authorName).name}`.toLowerCase().includes(words)).reverse().slice(0, 100)), [list, words, v]);
  const oldest = list[0]?.timestamp.toMillis();
  return (
    <Panel title="Search" sub={`#${v.channel.name}`} onClose={onClose}>
      <div className="ch-side-search ui-search"><Search size={17} aria-hidden="true" /><input className="ui-input" autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Words or a name" aria-label="Search messages" /></div>
      <div className="ch-side-scroll">
        {words.length > 1 && hits.length === 0 && <Nothing mood="think" title="No matches" text={more ? 'Not in the messages loaded so far. Look further back below.' : 'Nothing in this channel has those words.'} />}
        {hits.map(m => <Hit key={m.id} m={m} mark={words} onOpen={() => onJump(m.id)} foot={m.thread ? 'In a thread' : undefined} />)}
        {words.length > 1 && oldest && (more
          ? <button className="ui-btn ui-btn-soft ui-btn-sm ch-further" disabled={busy} onClick={async () => { setBusy(true); try { await loadOlder(200); } finally { setBusy(false); } }}>{busy ? 'Looking…' : `Look further back than ${ago(oldest)}`}</button>
          : hits.length > 0 && <p className="ch-side-note">That’s everything in this channel.</p>)}
      </div>
    </Panel>
  );
}

export function ReportsPanel({ reports, channels, onClose, onOpen }: { reports: Report[]; channels: Channel[]; onClose: () => void; onOpen: (r: Report) => void }) {
  const v = useView();
  const toast = useToast();
  const act = async (work: Promise<unknown>, done: string) => { try { await work; toast(done); } catch { toast('That didn’t go through. Try again.', 'error'); } };
  return (
    <Panel title="Reported" sub="Only managers see this" onClose={onClose}>
      <div className="ch-side-scroll">
        {reports.length === 0 ? <Nothing mood="cheer" title="All clear" text="Messages people report show up here." /> : reports.map(r => (
          <div key={r.id} className="ch-pinned">
            <div className="ch-hit-head"><b>{r.reason}</b></div>
            <blockquote>{r.excerpt || 'A shared page or poll'}</blockquote>
            <p>From {r.authorName} in #{channels.find(c => c.id === r.channelId)?.name ?? 'deleted channel'}. Reported by {r.byName}, {ago(r.at.toMillis())}.</p>
            <div className="ch-report-row">
              <button className="ui-btn ui-btn-soft ui-btn-sm" onClick={() => onOpen(r)}>Go to message</button>
              <button className="ui-btn ui-btn-ghost ui-btn-sm" onClick={() => act(chatService.closeReport(v.team.id, r.id), 'Report closed')}><Check size={15} /> Keep it</button>
              <button className="ui-btn ui-btn-ghost ui-btn-sm ch-danger" onClick={() => act((async () => {
                const m = await chatService.one(v.team.id, r.channelId, r.messageId);
                if (m) await chatService.remove(v.team.id, r.channelId, m);
                await chatService.closeReport(v.team.id, r.id);
              })(), 'Message deleted')}><Trash2 size={15} /> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
