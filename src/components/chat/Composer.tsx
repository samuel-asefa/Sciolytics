import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode, Ref } from 'react';
import { AtSign, Bold, ChartNoAxesColumn, Code, FileText, Italic, List, Paperclip, Plus, SendHorizontal, Smile, X } from 'lucide-react';
import { ruleEvent } from '../../lib/ruleEvents';
import { MAX_TEXT, type Channel, type LinkCard } from '../../services/chatService';
import { findEmoji } from './emoji';
import EmojiPicker from './EmojiPicker';
import Pop from './Pop';
import { initials, tint, type Person } from './view';

export interface Attachment { link?: LinkCard; test?: { id: string; title: string } }
export interface ComposerHandle { focus: () => void; insert: (text: string) => void; attach: (a: Attachment) => void }

interface Props {
  ref?: Ref<ComposerHandle>;
  label: string;
  placeholder: string;
  people: Person[];
  channels: Channel[];
  me: string;
  /** Keeps what you typed while you look at another channel */
  draftKey?: string;
  /** Editing a message rather than writing one */
  initial?: string;
  onCancel?: () => void;
  onSend: (text: string, extra: Attachment) => void;
  onTyping?: () => void;
  /** ↑ in an empty box */
  onUp?: () => void;
  onShare?: () => void;
  onPoll?: () => void;
}

interface Suggestion { key: string; icon: ReactNode; label: string; note?: string; insert: string }

const read = (key?: string) => { try { return (key && sessionStorage.getItem(`sciolytics:draft:${key}`)) || ''; } catch { return ''; } };
const write = (key: string, text: string) => {
  try { if (text) sessionStorage.setItem(`sciolytics:draft:${key}`, text); else sessionStorage.removeItem(`sciolytics:draft:${key}`); } catch { /* storage unavailable */ }
};
const coarse = () => window.matchMedia('(pointer: coarse)').matches;

/** The @name, #channel or :emoji being typed just before the cursor. */
function tokenAt(text: string, caret: number): { sign: string; q: string; start: number } | null {
  const m = /(^|[\s(])([@#:])([^\s@#:][^\n@#:]{0,30}|)$/.exec(text.slice(0, caret));
  return m ? { sign: m[2], q: m[3].toLowerCase(), start: m.index + m[1].length } : null;
}

export default function Composer({ ref, label, placeholder, people, channels, me, draftKey, initial, onCancel, onSend, onTyping, onUp, onShare, onPoll }: Props) {
  const box = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState(() => initial ?? read(draftKey));
  const [extra, setExtra] = useState<Attachment>({});
  const [caret, setCaret] = useState(0);
  const [pick, setPick] = useState(0);
  const [dismissed, setDismissed] = useState(-1);
  const [emojiAt, setEmojiAt] = useState<DOMRect | null>(null);
  const [plusAt, setPlusAt] = useState<DOMRect | null>(null);
  const nextCaret = useRef<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const editing = initial !== undefined;

  useLayoutEffect(() => {
    const el = box.current!;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 220)}px`;
    if (nextCaret.current !== null) {
      el.focus();
      el.setSelectionRange(nextCaret.current, nextCaret.current);
      setCaret(nextCaret.current);
      nextCaret.current = null;
    }
  }, [text]);

  useEffect(() => { if (draftKey) write(draftKey, text); }, [draftKey, text]);
  useEffect(() => {
    if (!editing) return;
    const el = box.current!;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, [editing]);
  // An edit box can open, or grow, past the bottom of the messages
  useLayoutEffect(() => { if (editing) root.current?.scrollIntoView({ block: 'nearest' }); }, [editing, text]);

  const insert = (piece: string, from = box.current!.selectionStart, to = box.current!.selectionEnd) => {
    nextCaret.current = from + piece.length;
    setText(t => (t.slice(0, from) + piece + t.slice(to)).slice(0, MAX_TEXT));
  };
  useImperativeHandle(ref, () => ({
    focus: () => box.current?.focus(),
    insert: piece => insert(piece),
    attach: a => { setExtra(a); box.current?.focus(); },
  }));

  // ── Suggestions ──
  const token = tokenAt(text, caret);
  let options: Suggestion[] = [];
  if (token && token.start !== dismissed) {
    const { sign, q } = token;
    if (sign === '@') {
      options = [
        ...people.filter(p => p.uid !== me && (p.name.toLowerCase().startsWith(q) || (!q.includes(' ') && p.name.toLowerCase().split(' ').some(w => w.startsWith(q)))))
          .slice(0, 7).map(p => ({ key: p.uid, icon: <span className="ch-avatar" style={{ background: p.role?.color ?? tint(p.uid) }}>{initials(p.name)}</span>, label: p.name, note: p.role?.name ?? (p.owner ? 'Owner' : undefined), insert: `@${p.name} ` })),
        ...('team'.startsWith(q) ? [{ key: 'team', icon: <span className="ch-avatar" style={{ background: 'var(--primary-color)' }}>@</span>, label: 'team', note: 'Notify everyone', insert: '@team ' }] : []),
      ];
    } else if (sign === '#') {
      options = channels.filter(c => c.name.startsWith(q)).slice(0, 8).map(c => ({ key: c.id, icon: <span className="ch-sug-sign">#</span>, label: c.name, note: c.topic, insert: `#${c.name} ` }));
    } else if (q.length > 1 && !q.includes(' ')) {
      options = findEmoji(q, 8).map(e => ({ key: e.char, icon: <span className="ch-sug-emoji">{e.char}</span>, label: `:${e.words.split(' ')[0]}:`, note: e.words, insert: `${e.char} ` }));
    }
  }
  const chosen = Math.min(pick, options.length - 1);
  const take = (s: Suggestion) => { insert(s.insert, token!.start, caret); setPick(0); };

  // ── Formatting ──
  const wrap = (mark: string) => {
    const el = box.current!, a = el.selectionStart, b = el.selectionEnd, inner = text.slice(a, b);
    const on = text.slice(a - mark.length, a) === mark && text.slice(b, b + mark.length) === mark;
    setText(on ? text.slice(0, a - mark.length) + inner + text.slice(b + mark.length) : text.slice(0, a) + mark + inner + mark + text.slice(b));
    const shift = on ? -mark.length : mark.length;
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + shift, b + shift); });
  };
  const list = () => {
    const el = box.current!, a = text.lastIndexOf('\n', el.selectionStart - 1) + 1, b = el.selectionEnd;
    const lines = text.slice(a, b).split('\n');
    const on = lines.every(l => l.startsWith('- '));
    insert(lines.map(l => (on ? l.slice(2) : `- ${l}`)).join('\n'), a, b);
  };

  const empty = !text.trim() && !extra.link && !extra.test;
  const send = () => {
    if (empty) return;
    onSend(text.trim(), extra);
    if (!editing) { setText(''); setExtra({}); setDismissed(-1); }
  };

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (options.length) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setPick((chosen + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length); return; }
      if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); take(options[chosen]); return; }
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setDismissed(token!.start); return; }
    }
    if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey) {
      const mark = ({ b: '**', i: '*', e: '`' } as Record<string, string>)[e.key.toLowerCase()];
      if (mark) { e.preventDefault(); wrap(mark); return; }
    }
    if (e.key === 'Escape' && onCancel) { e.preventDefault(); e.stopPropagation(); onCancel(); return; }
    if (e.key === 'ArrowUp' && !text && onUp) { e.preventDefault(); onUp(); return; }
    if (e.key !== 'Enter' || e.altKey) return;
    // Phones have no Shift+Enter, so there Enter starts a new line and the button sends
    if (!e.metaKey && !e.ctrlKey && (e.shiftKey || coarse())) {
      const at = e.currentTarget.selectionStart, line = text.slice(text.lastIndexOf('\n', at - 1) + 1, at);
      const bullet = /^([-*] |(\d+)([.)]) )(.*)$/.exec(line);
      if (bullet) {
        e.preventDefault();
        if (!bullet[4]) insert('', at - line.length, at);
        else insert(`\n${bullet[2] ? `${Number(bullet[2]) + 1}${bullet[3]} ` : bullet[1]}`, at, at);
      }
      return;
    }
    e.preventDefault();
    send();
  };

  const attached = extra.test ? { name: extra.test.title, sub: 'Practice test' } : extra.link ? { name: ruleEvent(extra.link.id)?.name ?? 'General rules', sub: { guide: 'Event guide', rules: '2027 rules', cards: 'Flashcards' }[extra.link.type] } : null;
  const left = MAX_TEXT - text.length;

  return (
    <div ref={root} className={`ch-composer${editing ? ' is-edit' : ''}`}>
      {options.length > 0 && (
        <div className="ch-sug" role="listbox" aria-label="Suggestions">
          {options.map((s, i) => (
            <button key={s.key} role="option" aria-selected={i === chosen} className={i === chosen ? 'is-on' : ''} onPointerDown={e => { e.preventDefault(); take(s); }} onPointerMove={() => setPick(i)}>
              {s.icon}<b>{s.label}</b>{s.note && <span>{s.note}</span>}
            </button>
          ))}
        </div>
      )}
      {attached && (
        <div className="ch-attached"><FileText size={17} aria-hidden="true" /><span><b>{attached.name}</b> {attached.sub}</span>
          <button onClick={() => setExtra({})} aria-label="Remove attachment"><X size={15} /></button>
        </div>
      )}
      <textarea
        ref={box} rows={1} value={text} aria-label={label} placeholder={placeholder} maxLength={MAX_TEXT} spellCheck
        onChange={e => { setText(e.target.value); setCaret(e.target.selectionStart); setPick(0); if (e.target.value.trim()) onTyping?.(); }}
        onSelect={e => setCaret(e.currentTarget.selectionStart)}
        onKeyDown={onKey}
      />
      <div className="ch-bar">
        {!editing && (onShare || onPoll) && <button className="is-plus" onClick={e => setPlusAt(e.currentTarget.getBoundingClientRect())} aria-label="Share a test, guide or poll" title="Share a test, guide or poll"><Plus size={18} /></button>}
        <button onClick={e => setEmojiAt(e.currentTarget.getBoundingClientRect())} aria-label="Emoji" title="Emoji"><Smile size={18} /></button>
        <button onClick={() => insert(/(^|\s)$/.test(text.slice(0, box.current!.selectionStart)) ? '@' : ' @')} aria-label="Mention someone" title="Mention someone"><AtSign size={17} /></button>
        <span className="ch-bar-line" />
        <button className="is-format" onClick={() => wrap('**')} aria-label="Bold" title="Bold"><Bold size={16} /></button>
        <button className="is-format" onClick={() => wrap('*')} aria-label="Italic" title="Italic"><Italic size={16} /></button>
        <button className="is-format" onClick={() => wrap('`')} aria-label="Code" title="Code"><Code size={17} /></button>
        <button className="is-format" onClick={list} aria-label="List" title="List"><List size={17} /></button>
        <span className="ch-bar-end">
          {left < 300 && <span className="ch-left ui-tnum">{left}</span>}
          {editing ? (
            <>
              <button className="ui-btn ui-btn-ghost ui-btn-sm" onClick={onCancel}>Cancel</button>
              <button className="ui-btn ui-btn-ink ui-btn-sm" onClick={send} disabled={empty}>Save</button>
            </>
          ) : <button className="ch-send" onClick={send} disabled={empty} aria-label="Send" title="Send"><SendHorizontal size={18} /></button>}
        </span>
      </div>
      {emojiAt && <EmojiPicker at={emojiAt} onPick={e => insert(`${e} `)} onClose={() => setEmojiAt(null)} />}
      {plusAt && (
        <Pop at={plusAt} label="Share" className="ch-menu" onClose={() => setPlusAt(null)}>
          {onShare && <button role="menuitem" data-focus onClick={() => { setPlusAt(null); onShare(); }}><Paperclip size={17} />Test, guide, rules or cards</button>}
          {onPoll && <button role="menuitem" onClick={() => { setPlusAt(null); onPoll(); }}><ChartNoAxesColumn size={17} />Poll</button>}
        </Pop>
      )}
    </div>
  );
}
