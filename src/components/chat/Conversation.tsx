import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown, ArrowLeft, AtSign, Bell, BellOff, BookOpen, Copy, Eye, EyeOff, Flag, Layers, Link2, MailOpen, MessageSquareReply, MessagesSquare,
  MoreHorizontal, Pencil, Pin, PinOff, Scale, Search, Settings2, Trash2,
} from 'lucide-react';
import { Timestamp } from 'firebase/firestore';
import Bunsen from '../Bunsen';
import EventArt from '../EventArt';
import { useToast } from '../Toast';
import { useChatFeed } from '../../contexts/ChatContext';
import { ruleEvent } from '../../lib/ruleEvents';
import { useMessages, useTyping } from '../../lib/useChat';
import { chatService, GENERAL, type Channel, type ChatMessage, type Me, type Poll, type Report } from '../../services/chatService';
import { firestoreService, type CustomTest, type Team } from '../../services/firestoreService';
import Composer, { type Attachment, type ComposerHandle } from './Composer';
import { PollDialog, ReportDialog, ShareDialog } from './Dialogs';
import { QUICK } from './emoji';
import EmojiPicker from './EmojiPicker';
import { decode, encode } from './format';
import Message, { NewsNote } from './Message';
import { PinsPanel, ReportsPanel, SearchPanel, ThreadPanel, ThreadsPanel } from './Panels';
import Pop from './Pop';
import { centerIn, dayName, sameDay, tint, initials, ViewContext, type ChatView, type Person } from './view';

type Side = null | { kind: 'thread'; id: string } | { kind: 'pins' | 'threads' | 'search' | 'reports' };
type Menu = { kind: 'message' | 'emoji'; m: ChatMessage; at: DOMRect } | { kind: 'person'; uid: string; at: DOMRect } | { kind: 'channel'; at: DOMRect };

interface Props {
  team: Team;
  channel: Channel;
  channels: Channel[];
  me: Me;
  moderator: boolean;
  people: Person[];
  reports: Report[];
  /** A message to scroll to, from a copied link */
  target: string | null;
  onTargetDone: () => void;
  onBack: () => void;
  onChannel: (id: string, message?: string) => void;
  onEdit: () => void;
  onDelete: () => void;
}

/** Runs of one person's messages within five minutes share a name and picture. */
const joins = (a: ChatMessage | undefined, b: ChatMessage) =>
  !!a && !a.deletedAt && a.authorId === b.authorId && b.timestamp.toMillis() - a.timestamp.toMillis() < 300000 && sameDay(a.timestamp.toMillis(), b.timestamp.toMillis());

export default function Conversation({ team, channel, channels, me, moderator, people, reports, target, onTargetDone, onBack, onChannel, onEdit, onDelete }: Props) {
  const toast = useToast();
  const chat = useChatFeed();
  const { setViewing } = chat;
  const read = chat.feed(team.id).read;
  const { list, ready, more, error, loadOlder, refresh } = useMessages(team.id, channel.id);
  const typing = useTyping(team.id, channel.id, me.uid);
  const [side, setSide] = useState<Side>(null);
  // Threads opened since you came in, so their dots clear
  const [threads, setThreads] = useState<Record<string, number>>({});
  const openId = side?.kind === 'thread' ? side.id : null;
  useEffect(() => { if (openId) return () => setThreads(t => ({ ...t, [openId]: Date.now() })); }, [openId]);
  const [menu, setMenu] = useState<Menu | null>(null);
  const [dialog, setDialog] = useState<null | 'share' | 'poll' | { report: ChatMessage }>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [lit, setLit] = useState<string | null>(null);
  const [atEnd, setAtEnd] = useState(true);
  const [tests, setTests] = useState<CustomTest[] | null>(null);
  const composer = useRef<ComposerHandle>(null);
  const shareTo = useRef<ComposerHandle | null>(null);

  // Where the "New" line goes: fixed when you open the channel, so it doesn't move while you read
  const [seen, setSeen] = useState(() => (read?.read ? read.read[channel.id]?.at?.toMillis() ?? 0 : Number.MAX_SAFE_INTEGER));

  const main = useMemo(() => list.filter(m => !m.thread), [list]);
  const byId = useMemo(() => new Map(people.map(p => [p.uid, p])), [people]);
  const names = useMemo(() => Object.fromEntries(people.map(p => [p.uid, p.name])), [people]);

  // ── Scrolling ──
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const stick = useRef(true);
  const last = useRef({ first: '', height: 0, started: false });
  const toEnd = useCallback((smooth = false) => { const b = box.current; if (b) b.scrollTo({ top: b.scrollHeight, behavior: smooth ? 'smooth' : 'auto' }); }, []);

  useLayoutEffect(() => {
    const b = box.current;
    if (!b || !ready) return;
    const was = last.current, first = main[0]?.id ?? '';
    if (!was.started) {
      const line = b.querySelector<HTMLElement>('.ch-new');
      if (line && b.scrollHeight - line.offsetTop > b.clientHeight) { b.scrollTop = line.offsetTop - 60; stick.current = false; }
      else b.scrollTop = b.scrollHeight;
    } else if (stick.current) b.scrollTop = b.scrollHeight;
    // Older messages went in above: keep what you were reading where it was
    else if (first !== was.first) b.scrollTop += b.scrollHeight - was.height;
    last.current = { first, height: b.scrollHeight, started: true };
  }, [main, ready]);

  // The composer growing or a panel opening changes the height; stay at the end if you were there
  useEffect(() => {
    const watch = new ResizeObserver(() => { if (stick.current) toEnd(); if (box.current) last.current.height = box.current.scrollHeight; });
    if (box.current) watch.observe(box.current);
    if (inner.current) watch.observe(inner.current);
    return () => watch.disconnect();
  }, [toEnd]);

  const onScroll = () => {
    const b = box.current!;
    stick.current = b.scrollHeight - b.scrollTop - b.clientHeight < 60;
    setAtEnd(stick.current);
    if (b.scrollTop < 400 && more) void loadOlder().catch(() => {});
  };
  // Replies share the page with messages, so a busy thread can leave the first page short
  useEffect(() => { if (ready && more && main.length < 15) void loadOlder().catch(() => {}); }, [ready, more, main.length, loadOlder]);

  // ── What you've read ──
  const pending = useRef<{ at: Timestamp; n: number } | null>(null);
  const saved = useRef('');
  const flush = useCallback(() => {
    const p = pending.current;
    if (!p) return;
    pending.current = null;
    const key = `${p.n}/${p.at.toMillis()}`;
    if (key === saved.current) return;
    saved.current = key;
    chatService.markRead(me.uid, team.id, { [channel.id]: p }).catch(() => { saved.current = ''; });
  }, [me.uid, team.id, channel.id]);

  const [awake, setAwake] = useState(document.visibilityState === 'visible');
  useEffect(() => {
    const see = () => { setAwake(document.visibilityState === 'visible'); if (document.visibilityState === 'hidden') flush(); };
    document.addEventListener('visibilitychange', see);
    return () => document.removeEventListener('visibilitychange', see);
  }, [flush]);

  const paused = useRef(false);
  const stored = read?.read?.[channel.id];
  const newest = Math.max(main[main.length - 1]?.timestamp.toMillis() ?? 0, channel.mentions?.[me.uid]?.toMillis() ?? 0, channel.mentionAll?.toMillis() ?? 0, channel.lastAt?.toMillis() ?? 0);
  const count = channel.count ?? 0;
  useEffect(() => {
    if (!ready || !awake || !atEnd || paused.current) { setViewing(null); return; }
    setViewing({ teamId: team.id, channelId: channel.id });
    if (stored && stored.n === count && stored.at.toMillis() >= newest) return;
    pending.current = { at: Timestamp.fromMillis(newest || Date.now()), n: count };
    // Save right away the first time, then at most every 15 seconds while you're reading along
    const t = window.setTimeout(flush, saved.current ? 15000 : 400);
    return () => window.clearTimeout(t);
  }, [ready, awake, atEnd, newest, count, stored, team.id, channel.id, setViewing, flush]);
  useEffect(() => () => { flush(); setViewing(null); }, [flush, setViewing]);

  // ── Finding a message ──
  const jump = useCallback(async (id: string) => {
    let m = list.find(x => x.id === id) ?? null;
    if (!m) {
      m = await chatService.one(team.id, channel.id, id).catch(() => null);
      if (!m) { toast('That message was deleted', 'info'); return; }
    }
    if (m.thread) { setSide({ kind: 'thread', id: m.thread }); setLit(id); return; }
    stick.current = false;
    const at = m.timestamp.toMillis();
    let oldest: number | null = list[0]?.timestamp.toMillis() ?? 0;
    for (let i = 0; i < 12 && oldest !== null && oldest > at; i++) oldest = await loadOlder(100).catch(() => null);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const el = box.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`);
      if (!el) { toast('That message is too far back to jump to', 'info'); return; }
      centerIn(box.current, el);
      setLit(id);
    }));
  }, [list, loadOlder, team.id, channel.id, toast]);
  useEffect(() => { if (lit) { const t = window.setTimeout(() => setLit(null), 2600); return () => window.clearTimeout(t); } }, [lit]);
  const wanted = useRef<string | null>(null);
  useEffect(() => {
    if (!target || !ready || wanted.current === target) return;
    wanted.current = target;
    void jump(target).then(onTargetDone);
  }, [target, ready, jump, onTargetDone]);

  // ── Doing things to messages ──
  const attempt = useCallback(async (work: Promise<unknown>, m?: ChatMessage, problem = 'That didn’t go through. Try again.') => {
    try { await work; if (m) await refresh(m.id); return true; } catch (e) { console.error(e); toast(problem, 'error'); return false; }
  }, [refresh, toast]);

  const typedAt = useRef(0);
  const onTyping = () => {
    // Only worth a write when someone else is around to see it
    const other = [...list].reverse().find(m => m.authorId !== me.uid);
    if (!other || Date.now() - other.timestamp.toMillis() > 900000 || Date.now() - typedAt.current < 6000) return;
    typedAt.current = Date.now();
    chatService.typing(team.id, me, channel.id).catch(() => {});
  };
  const stopTyping = () => { if (typedAt.current) { typedAt.current = 0; chatService.stopTyping(team.id, me.uid).catch(() => {}); } };

  const post = async (text: string, extra: Attachment, parent?: ChatMessage, poll?: Poll) => {
    const { content, mentions, everyone } = encode(text, people);
    if (!parent) { stick.current = true; setSeen(Number.MAX_SAFE_INTEGER); requestAnimationFrame(() => toEnd()); }
    stopTyping();
    paused.current = false;
    const ok = await attempt(chatService.send(team.id, channel.id, me, { content, mentions, everyone: everyone && !parent, link: extra.link, test: extra.test, poll }, names, parent), parent, 'Your message didn’t send.');
    if (!ok && text) { if (parent) shareTo.current?.insert(text); else composer.current?.insert(text); }
  };

  const remove = (m: ChatMessage) => {
    if (!window.confirm(m.authorId === me.uid ? 'Delete this message?' : `Delete this message from ${byId.get(m.authorId)?.name ?? m.authorName}?`)) return;
    void attempt(chatService.remove(team.id, channel.id, m), m);
  };
  const copy = async (text: string, done: string) => { try { await navigator.clipboard.writeText(text); toast(done); } catch { toast('Copying is blocked in this browser', 'error'); } };
  const linkTo = (m: ChatMessage) => `${window.location.origin}/teams?${new URLSearchParams({ team: team.id, tab: 'chat', channel: channel.id, message: m.id })}`;
  const unreadFrom = (m: ChatMessage) => {
    const at = Timestamp.fromMillis(m.timestamp.toMillis() - 1), behind = main.filter(x => x.timestamp.toMillis() >= m.timestamp.toMillis()).length;
    paused.current = true;
    pending.current = null;
    setSeen(at.toMillis());
    setViewing(null);
    void attempt(chatService.markRead(me.uid, team.id, { [channel.id]: { at, n: Math.max(0, count - behind) } }));
  };
  const saveEdit = (m: ChatMessage, text: string) => {
    setEditing(null);
    const { content } = encode(text, people);
    if (content && content !== m.content) void attempt(chatService.edit(team.id, channel.id, m, content, names), m);
  };
  const editor = (m: ChatMessage) => editing === m.id
    ? <Composer label="Edit message" placeholder="Edit message" initial={decode(m.content, names)} people={people} channels={channels} me={me.uid} onCancel={() => setEditing(null)} onSend={t => saveEdit(m, t)} />
    : undefined;
  const editLast = () => { const m = [...main].reverse().find(x => x.authorId === me.uid && !x.deletedAt); if (m) setEditing(m.id); };

  const share = (to: ComposerHandle | null) => {
    shareTo.current = to;
    setDialog('share');
    if (!tests) firestoreService.getCustomTests(me.uid).then(setTests, () => setTests([]));
  };

  const view = useMemo<ChatView>(() => ({
    team, channel, me: me.uid, moderator, people, seen,
    threadSeen: id => (openId === id ? Infinity : threads[id] ?? 0),
    hidden: read?.hidden ?? {},
    person: (uid, fallback) => byId.get(uid) ?? { uid, name: fallback || 'Former member', owner: false },
    format: { names, me: me.uid, channels: Object.fromEntries(channels.map(c => [c.name, c.id])), openChannel: onChannel },
    react: (m, emoji) => void attempt(chatService.react(team.id, channel.id, m, me.uid, emoji), m),
    vote: (m, option) => void attempt(chatService.vote(team.id, channel.id, m, me.uid, option), m),
    openThread: m => setSide({ kind: 'thread', id: m.thread ?? m.id }),
    openMenu: (m, at) => setMenu({ kind: 'message', m, at }),
    openEmoji: (m, at) => setMenu({ kind: 'emoji', m, at }),
    openPerson: (uid, at) => setMenu({ kind: 'person', uid, at }),
  }), [team, channel, channels, me.uid, moderator, people, byId, names, seen, openId, threads, read?.hidden, onChannel, attempt]);

  const event = ruleEvent(channel.event);
  const closed = channel.kind === 'news' && !moderator;
  const muted = !!read?.muted?.[channel.id];
  const canEditChannel = moderator || channel.createdBy === me.uid;
  const close = () => setMenu(null);
  const item = (icon: ReactNode, label: string, act: () => void, cls = '') => <button role="menuitem" className={cls} onClick={() => { close(); act(); }}>{icon}{label}</button>;
  const freshCount = main.filter(m => m.timestamp.toMillis() > seen && m.authorId !== me.uid).length;
  let fresh = false;

  return (
    <ViewContext.Provider value={view}>
      <section className={`ch-main${side ? ' has-side' : ''}`} aria-label={`#${channel.name}`} onKeyDown={e => { if (e.key === 'Escape' && side && !menu && !dialog) setSide(null); }}>
        <header className="ch-head">
          <button className="ch-back" onClick={onBack} aria-label="All channels"><ArrowLeft size={20} /></button>
          {event && <span className="ch-head-art" style={{ ['--ev' as string]: event.color }}><EventArt slug={event.slug} /></span>}
          <div className="ch-head-text">
            <h2><span>#{channel.name}</span>{muted && <BellOff size={14} aria-label="Muted" />}</h2>
            {channel.topic && <p title={channel.topic}>{channel.topic}</p>}
          </div>
          {event && (
            <nav className="ch-links" aria-label={event.name}>
              {event.number > 0 && <Link to={`/wiki/${event.wikiId}`}><BookOpen size={15} />Guide</Link>}
              <Link to={`/rules/${event.wikiId}`}><Scale size={15} />Rules</Link>
              {event.number > 0 && <Link to={`/flashcards/${event.wikiId}`}><Layers size={15} />Cards</Link>}
            </nav>
          )}
          <div className="ch-head-tools">
            {moderator && reports.length > 0 && <button className="is-report" onClick={() => setSide({ kind: 'reports' })} title="Reported messages" aria-label={`Reported messages, ${reports.length}`}><Flag size={17} /><b>{reports.length}</b></button>}
            <button className="is-wide" aria-pressed={side?.kind === 'threads'} onClick={() => setSide(s => (s?.kind === 'threads' ? null : { kind: 'threads' }))} title="Threads" aria-label="Threads"><MessagesSquare size={18} /></button>
            <button className="is-wide" aria-pressed={side?.kind === 'pins'} onClick={() => setSide(s => (s?.kind === 'pins' ? null : { kind: 'pins' }))} title="Pinned messages" aria-label="Pinned messages"><Pin size={18} /></button>
            <button aria-pressed={side?.kind === 'search'} onClick={() => setSide(s => (s?.kind === 'search' ? null : { kind: 'search' }))} title="Search this channel" aria-label="Search this channel"><Search size={18} /></button>
            <button onClick={e => setMenu({ kind: 'channel', at: e.currentTarget.getBoundingClientRect() })} title="Channel options" aria-label="Channel options"><MoreHorizontal size={18} /></button>
          </div>
        </header>

        <div className="ch-body">
          <div className="ch-stage">
            <div className="ch-scroll" ref={box} onScroll={onScroll} tabIndex={-1}>
              <div className="ch-flow" ref={inner} role="log" aria-label={`Messages in #${channel.name}`} aria-live="polite" aria-relevant="additions">
                {!ready ? <Loading /> : error ? (
                  <div className="ch-start"><Bunsen size={88} mood="think" /><h3>Couldn’t open this channel</h3><p>Check your connection, then reload the page.</p></div>
                ) : more ? <Loading rows={2} /> : <Start channel={channel} team={team} alone={team.members.length < 2} />}
                {main.map((m, i) => {
                  const at = m.timestamp.toMillis(), prev = main[i - 1];
                  const day = !prev || !sameDay(prev.timestamp.toMillis(), at);
                  const line = !fresh && at > seen && m.authorId !== me.uid;
                  if (line) fresh = true;
                  return (
                    <Fragment key={m.id}>
                      {day && <div className={`ch-day${line ? ' ch-new' : ''}`}><span>{dayName(at)}</span>{line && <b>New</b>}</div>}
                      {line && !day && <div className="ch-day ch-new"><b>New</b></div>}
                      <Message m={m} head={day || line || !joins(prev, m)} lit={lit === m.id} editor={editor(m)} />
                    </Fragment>
                  );
                })}
              </div>
            </div>
            {!atEnd && ready && (
              <button className="ch-down" onClick={() => { stick.current = true; toEnd(true); }}><ArrowDown size={16} />{freshCount ? `${freshCount} new` : 'Latest messages'}</button>
            )}
          </div>

          <div className="ch-foot">
            {closed ? <NewsNote text="Only captains and managers post here. You can still react and reply in threads." /> : (
              <Composer key={channel.id} ref={composer} label={`Message #${channel.name}`} placeholder={`Message #${channel.name}`} draftKey={`${team.id}/${channel.id}`}
                people={people} channels={channels} me={me.uid} onTyping={onTyping} onUp={editLast} onShare={() => share(composer.current)} onPoll={() => setDialog('poll')} onSend={(t, x) => void post(t, x)} />
            )}
            <p className="ch-typing" aria-live="polite">{typing.length > 0 && <><i /><i /><i />{typing.length === 1 ? `${typing[0]} is typing` : typing.length === 2 ? `${typing[0]} and ${typing[1]} are typing` : 'Several people are typing'}</>}</p>
          </div>
        </div>

        {side?.kind === 'thread' && (
          <ThreadPanel key={side.id} id={side.id} lit={lit} editor={editor} onClose={() => setSide(null)} channels={channels} onReply={(t, x, p) => { void post(t, x, p); }} onShare={share} />
        )}
        {side?.kind === 'pins' && <PinsPanel version={main.filter(m => m.pinnedAt).length} onClose={() => setSide(null)} onJump={id => void jump(id)} />}
        {side?.kind === 'threads' && <ThreadsPanel onClose={() => setSide(null)} />}
        {side?.kind === 'search' && <SearchPanel list={list} more={more} loadOlder={loadOlder} onClose={() => setSide(null)} onJump={id => void jump(id)} />}
        {side?.kind === 'reports' && <ReportsPanel reports={reports} channels={channels} onClose={() => setSide(null)} onOpen={r => (r.channelId === channel.id ? void jump(r.messageId) : onChannel(r.channelId, r.messageId))} />}
      </section>

      {menu?.kind === 'emoji' && <EmojiPicker at={menu.at} onClose={close} onPick={e => view.react(menu.m, e)} />}
      {menu?.kind === 'message' && (
        <Pop at={menu.at} label="Message" className="ch-menu" onClose={close}>
          <div className="ch-quick">{QUICK.map(e => <button key={e} onClick={() => { close(); view.react(menu.m, e); }} aria-label={`React with ${e}`}>{e}</button>)}</div>
          {!menu.m.thread && side?.kind !== 'thread' && item(<MessageSquareReply size={17} />, 'Reply in thread', () => view.openThread(menu.m))}
          {menu.m.authorId === me.uid && !menu.m.poll && item(<Pencil size={17} />, 'Edit', () => setEditing(menu.m.id))}
          {menu.m.content && item(<Copy size={17} />, 'Copy text', () => void copy(decode(menu.m.content, names), 'Copied'))}
          {item(<Link2 size={17} />, 'Copy link', () => void copy(linkTo(menu.m), 'Link copied. It works for people on this team.'))}
          {!menu.m.thread && (moderator || menu.m.authorId === me.uid) && item(menu.m.pinnedAt ? <PinOff size={17} /> : <Pin size={17} />, menu.m.pinnedAt ? 'Unpin' : 'Pin', () => void attempt(chatService.pin(team.id, channel.id, menu.m), menu.m))}
          {!menu.m.thread && item(<MailOpen size={17} />, 'Mark unread from here', () => unreadFrom(menu.m))}
          {menu.m.authorId !== me.uid && item(<Flag size={17} />, 'Report', () => setDialog({ report: menu.m }))}
          {(moderator || menu.m.authorId === me.uid) && item(<Trash2 size={17} />, 'Delete', () => remove(menu.m), 'is-danger')}
        </Pop>
      )}
      {menu?.kind === 'person' && (() => {
        const p = view.person(menu.uid, list.find(m => m.authorId === menu.uid)?.authorName), off = !!read?.hidden?.[p.uid];
        return (
          <Pop at={menu.at} label={p.name} className="ch-menu ch-person" onClose={close}>
            <div className="ch-person-head"><span className="ch-avatar" style={{ background: p.role?.color ?? tint(p.uid) }}>{initials(p.name)}</span><div><b>{p.name}</b><span>{p.role?.name ?? (p.owner ? 'Owner' : byId.has(p.uid) ? 'Member' : 'No longer on the team')}</span></div></div>
            {p.uid !== me.uid && byId.has(p.uid) && !closed && item(<AtSign size={17} />, 'Mention', () => composer.current?.insert(`@${p.name} `))}
            {p.uid !== me.uid && item(off ? <Eye size={17} /> : <EyeOff size={17} />, off ? 'Show their messages' : 'Hide their messages', () => void attempt(chatService.hide(me.uid, team.id, p.uid, !off)))}
          </Pop>
        );
      })()}
      {menu?.kind === 'channel' && (
        <Pop at={menu.at} label="Channel" className="ch-menu" onClose={close}>
          {/* Phones have no room for these in the bar above */}
          {event && event.number > 0 && <Link role="menuitem" className="is-phone" to={`/wiki/${event.wikiId}`}><BookOpen size={17} />{event.name} guide</Link>}
          {event && <Link role="menuitem" className="is-phone" to={`/rules/${event.wikiId}`}><Scale size={17} />2027 rules</Link>}
          {event && event.number > 0 && <Link role="menuitem" className="is-phone" to={`/flashcards/${event.wikiId}`}><Layers size={17} />Flashcards</Link>}
          {item(<MessagesSquare size={17} />, 'Threads', () => setSide({ kind: 'threads' }), 'is-phone')}
          {item(<Pin size={17} />, 'Pinned messages', () => setSide({ kind: 'pins' }), 'is-phone')}
          {item(muted ? <Bell size={17} /> : <BellOff size={17} />, muted ? 'Unmute' : 'Mute, except mentions', () => void attempt(chatService.mute(me.uid, team.id, channel.id, !muted)))}
          {item(<Link2 size={17} />, 'Copy channel link', () => void copy(`${window.location.origin}/teams?${new URLSearchParams({ team: team.id, tab: 'chat', channel: channel.id })}`, 'Link copied'))}
          {canEditChannel && item(<Settings2 size={17} />, 'Edit channel', onEdit)}
          {moderator && channel.id !== GENERAL && item(<Trash2 size={17} />, 'Delete channel', onDelete, 'is-danger')}
        </Pop>
      )}
      {dialog === 'poll' && <PollDialog onClose={() => setDialog(null)} onSend={(q, p) => { setDialog(null); void post(q, {}, undefined, p); }} />}
      {dialog === 'share' && (
        <ShareDialog division={team.division} tests={tests} onClose={() => setDialog(null)} onPick={async (a, open) => {
          setDialog(null);
          if (open?.id && !(await attempt(firestoreService.updateCustomTest(open.id, { isPublic: true })))) return;
          if (open) setTests(t => t && t.map(x => (x.id === open.id ? { ...x, isPublic: true } : x)));
          shareTo.current?.attach(a);
        }} />
      )}
      {dialog && typeof dialog === 'object' && (
        <ReportDialog name={view.person(dialog.report.authorId, dialog.report.authorName).name} onClose={() => setDialog(null)} onSend={async reason => {
          const m = dialog.report;
          setDialog(null);
          if (await attempt(chatService.report(team.id, channel.id, m, me, reason, names))) toast('Report sent to your team’s managers');
        }} />
      )}
    </ViewContext.Provider>
  );
}

function Loading({ rows = 6 }: { rows?: number }) {
  return (
    <div className="ch-loading" aria-hidden="true">
      {Array.from({ length: rows }, (_, i) => <div key={i}><span className="ui-skeleton" /><span><span className="ui-skeleton" style={{ width: 120 }} /><span className="ui-skeleton" style={{ width: `${[72, 54, 86, 40, 66, 58][i % 6]}%` }} /></span></div>)}
    </div>
  );
}

function Start({ channel, team, alone }: { channel: Channel; team: Team; alone: boolean }) {
  const toast = useToast();
  const event = ruleEvent(channel.event);
  return (
    <div className="ch-start">
      {event ? <span className="ch-start-art" style={{ ['--ev' as string]: event.color }}><EventArt slug={event.slug} /></span> : <Bunsen size={88} mood={alone ? 'cheer' : 'think'} />}
      <h3>{channel.id === GENERAL ? `Welcome to ${team.name}` : `This is the start of #${channel.name}`}</h3>
      <p>{channel.topic || (channel.id === GENERAL ? 'Everyone on the team is here. Good for practice times, rides and wins.' : 'Say what you’re working on, or share a guide with the + button.')}</p>
      {alone && channel.id === GENERAL && (
        <button className="ui-btn ui-btn-ink" onClick={() => navigator.clipboard.writeText(team.joinCode).then(() => toast('Join code copied'), () => toast(`Your join code is ${team.joinCode}`, 'info'))}><Copy size={16} /> Copy the join code to invite people</button>
      )}
      <p className="ch-start-note">Your whole team can read this. Keep passwords, addresses and phone numbers out of it. <Link to="/guidelines">Chat guidelines</Link></p>
    </div>
  );
}
