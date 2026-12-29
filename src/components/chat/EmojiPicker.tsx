import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import Pop from './Pop';
import { findEmoji } from './emoji';

export default function EmojiPicker({ at, onPick, onClose }: { at: DOMRect; onPick: (emoji: string) => void; onClose: () => void }) {
  const [q, setQ] = useState('');
  const list = useMemo(() => findEmoji(q), [q]);
  const pick = (char: string) => { onPick(char); onClose(); };
  return (
    <Pop at={at} label="Pick an emoji" className="ch-emoji" onClose={onClose}>
      <label className="ch-emoji-search"><Search size={16} aria-hidden="true" />
        <input data-focus value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && list[0]) { e.preventDefault(); pick(list[0].char); } }} placeholder="Search emoji" aria-label="Search emoji" />
      </label>
      <div className="ch-emoji-grid">
        {list.map(e => <button key={e.char} onClick={() => pick(e.char)} title={e.words} aria-label={e.words}>{e.char}</button>)}
        {list.length === 0 && <p>No emoji for “{q}”</p>}
      </div>
    </Pop>
  );
}
