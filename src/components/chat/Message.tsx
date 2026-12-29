import { memo, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { Megaphone, MessageSquareReply, MoreHorizontal, Pin, SmilePlus } from 'lucide-react';
import type { ChatMessage } from '../../services/chatService';
import { PollCard, SharedCard } from './cards';
import { QUICK } from './emoji';
import { linkedPage, MessageText } from './format';
import { ago, clock, initials, tint, useView } from './view';

const noHover = () => window.matchMedia('(hover: none)').matches;

export function Avatar({ uid, name, size }: { uid: string; name: string; size?: number }) {
  const { person } = useView();
  return <span className="ch-avatar" style={{ background: person(uid).role?.color ?? tint(uid), width: size, height: size, fontSize: size && size * 0.4 }} aria-hidden="true">{initials(name)}</span>;
}

interface Props {
  m: ChatMessage;
  /** First of a run by the same person, so it carries the name and picture */
  head: boolean;
  inThread?: boolean;
  /** Replaces the text while you edit it */
  editor?: ReactNode;
  lit?: boolean;
}

function Message({ m, head, inThread, editor, lit }: Props) {
  const v = useView();
  const [shown, setShown] = useState(false);
  const who = v.person(m.authorId, m.authorName);
  const at = m.timestamp.toMillis();
  const rect = (e: MouseEvent) => (e.currentTarget as HTMLElement).getBoundingClientRect();
  const canPost = v.channel.kind !== 'news' || v.moderator;

  if (m.deletedAt) {
    return (
      <article className="ch-msg is-head is-gone" data-id={m.id}>
        <span className="ch-avatar is-gone" aria-hidden="true" />
        <div className="ch-msg-main"><p className="ch-gone">This message was deleted.</p>{!inThread && <Replies m={m} />}</div>
      </article>
    );
  }
  if (v.hidden[m.authorId] && !shown) {
    return (
      <article className="ch-msg is-head is-gone" data-id={m.id}>
        <span className="ch-avatar is-gone" aria-hidden="true" />
        <div className="ch-msg-main"><p className="ch-gone">Message from someone you hid. <button onClick={() => setShown(true)}>Show it</button></p></div>
      </article>
    );
  }

  const page = !m.link && !m.customTestId && m.content.includes('http') ? linkedPage(m.content) : null;
  const reactions = new Map<string, string[]>();
  for (const [uid, list] of Object.entries(m.reactions ?? {})) for (const e of list) reactions.set(e, [...(reactions.get(e) ?? []), uid]);
  const mentionsMe = m.content.includes(`<@${v.me}>`) || m.content.includes('<!team>');

  return (
    <article
      className={`ch-msg${head ? ' is-head' : ''}${m.sending ? ' is-sending' : ''}${mentionsMe ? ' is-mention' : ''}${lit ? ' is-lit' : ''}${m.pinnedAt && !inThread ? ' is-pinned' : ''}`}
      data-id={m.id}
      aria-label={`${who.name}, ${clock(at)}`}
      onClick={e => {
        // Phones have no hover, so a tap on the message opens its menu
        if (!editor && noHover() && !(e.target as HTMLElement).closest('button, a, textarea, input') && !window.getSelection()?.toString()) v.openMenu(m, rect(e));
      }}
      onContextMenu={e => {
        if (editor || noHover() || (e.target as HTMLElement).closest('a, textarea') || window.getSelection()?.toString()) return;
        e.preventDefault();
        v.openMenu(m, new DOMRect(e.clientX, e.clientY, 0, 0));
      }}
    >
      {head
        ? <button className="ch-avatar-btn" onClick={e => v.openPerson(m.authorId, rect(e))} aria-label={`About ${who.name}`}><Avatar uid={m.authorId} name={who.name} /></button>
        : <time className="ch-side-time ui-tnum" dateTime={new Date(at).toISOString()}>{clock(at)}</time>}
      <div className="ch-msg-main">
        {m.pinnedAt && !inThread && <span className="ch-pin"><Pin size={12} /> Pinned</span>}
        {head && (
          <header className="ch-msg-head">
            <button className="ch-author" onClick={e => v.openPerson(m.authorId, rect(e))}>{who.name}</button>
            {(who.owner || who.role) && <span className="ch-role" style={{ ['--role' as string]: who.role?.color ?? 'var(--text-secondary)' }}>{who.role?.name ?? 'Owner'}</span>}
            <time className="ch-time" dateTime={new Date(at).toISOString()} title={new Date(at).toLocaleString()}>{clock(at)}</time>
          </header>
        )}
        {editor ?? (
          <>
            {m.content && <MessageText content={m.content} ctx={v.format} />}
            {m.editedAt && <span className="ch-edited" title={new Date(m.editedAt.toMillis()).toLocaleString()}>edited</span>}
          </>
        )}
        {m.poll && <PollCard m={m} />}
        {m.customTestId ? <SharedCard test={{ id: m.customTestId, title: m.customTestTitle }} />
          : m.link ? <SharedCard link={m.link} />
          : page && (page.type === 'test' ? <SharedCard test={{ id: page.id }} /> : <SharedCard link={page} />)}
        {reactions.size > 0 && (
          <div className="ch-reactions">
            {[...reactions].map(([emoji, who]) => (
              <button key={emoji} className={`ch-reaction${who.includes(v.me) ? ' is-mine' : ''}`} aria-pressed={who.includes(v.me)} onClick={() => v.react(m, emoji)}
                title={`${who.map(u => (u === v.me ? 'You' : v.person(u).name)).join(', ')}`} aria-label={`${emoji} ${who.length}`}>
                <span>{emoji}</span><b className="ui-tnum">{who.length}</b>
              </button>
            ))}
            <button className="ch-reaction is-add" onClick={e => v.openEmoji(m, rect(e))} aria-label="Add a reaction"><SmilePlus size={15} /></button>
          </div>
        )}
        {!inThread && <Replies m={m} />}
      </div>
      {!editor && !m.sending && (
        <div className="ch-tools">
          {QUICK.slice(0, 3).map(e => <button key={e} className="is-emoji" onClick={() => v.react(m, e)} aria-label={`React with ${e}`}>{e}</button>)}
          <button onClick={e => v.openEmoji(m, rect(e))} aria-label="Add a reaction" title="Add a reaction"><SmilePlus size={17} /></button>
          {!inThread && <button onClick={() => v.openThread(m)} aria-label="Reply in thread" title={canPost ? 'Reply in thread' : 'Reply'}><MessageSquareReply size={17} /></button>}
          <button onClick={e => v.openMenu(m, rect(e))} aria-label="More" title="More"><MoreHorizontal size={17} /></button>
        </div>
      )}
    </article>
  );
}
export default memo(Message);

function Replies({ m }: { m: ChatMessage }) {
  const v = useView();
  if (!m.replyCount || m.replyCount < 1) return null;
  const mine = m.authorId === v.me || m.repliers?.includes(v.me);
  const last = m.lastReplyAt?.toMillis() ?? 0;
  const fresh = mine && m.lastReplyBy !== v.me && !!v.seen && last > Math.max(v.seen, v.threadSeen(m.id));
  return (
    <button className={`ch-replies${fresh ? ' is-new' : ''}`} onClick={() => v.openThread(m)}>
      <span className="ch-replies-who">{(m.repliers ?? []).slice(-4).map(u => <Avatar key={u} uid={u} name={v.person(u).name} size={22} />)}</span>
      <b>{m.replyCount} {m.replyCount === 1 ? 'reply' : 'replies'}</b>
      {last > 0 && <span className="ch-replies-time">{ago(last)}</span>}
    </button>
  );
}

export const NewsNote = ({ text }: { text: string }) => <p className="ch-closed"><Megaphone size={17} aria-hidden="true" />{text}</p>;
