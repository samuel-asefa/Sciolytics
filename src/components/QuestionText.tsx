import type { ReactNode } from 'react';
import { codeStart } from '../lib/questionText';

type Span = [number, number];

/** A question's text. Code and ciphers get a fixed-width font on their own lines. Spans are highlighted. */
export default function QuestionText({ text, event, spans = [], onRemove }: { text: string; event: string; spans?: Span[]; onRemove?: (i: number) => void }) {
  const split = codeStart(text, event);

  const piece = (from: number, to: number): ReactNode[] => {
    const parts: ReactNode[] = [];
    let at = from;
    spans.forEach(([a, b], i) => {
      const start = Math.max(a, from), end = Math.min(b, to);
      if (start >= end) return;
      if (start > at) parts.push(text.slice(at, start));
      parts.push(<mark key={i} onClick={() => onRemove?.(i)} title="Click to remove">{text.slice(start, end)}</mark>);
      at = end;
    });
    parts.push(text.slice(at, to));
    return parts;
  };

  if (split < 0) return <>{piece(0, text.length)}</>;
  return <>{piece(0, split)}<code className="q-code">{piece(split, text.length)}</code></>;
}
