import type { ReactNode, KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { EventMeta } from '../lib/events';
import EventArt from './EventArt';

interface EventCardProps {
  event: EventMeta;
  meta?: ReactNode;
  /** label of the white pill; omit to hide it */
  action?: string;
  to?: string;
  onClick?: () => void;
  selected?: boolean;
  dimmed?: boolean;
  /** 0–100 progress line under the meta text */
  progress?: number;
  /** control in the top-right corner (e.g. favourite) */
  corner?: ReactNode;
  /** extra round links next to the pill */
  extra?: ReactNode;
}

/** An event as a block of its own colour with its illustration bleeding off the right edge. */
export default function EventCard({ event, meta, action, to, onClick, selected, dimmed, progress, corner, extra }: EventCardProps) {
  const cls = `ev-card${selected ? ' is-selected' : ''}${dimmed ? ' is-dimmed' : ''}`;
  const style = { ['--ev' as string]: event.color };
  const body = (
    <>
      <EventArt slug={event.slug} />
      <span className="ev-name">{event.name}</span>
      {meta !== undefined && <span className="ev-meta ui-tnum">{meta}</span>}
      {progress !== undefined && <span className="ev-bar"><span style={{ width: `${progress}%` }} /></span>}
      {(action || extra) && (
        <span className="ev-foot">
          {action && <span className="ev-pill">{action} <ChevronRight size={16} /></span>}
          {extra}
        </span>
      )}
      {corner && <span className="ev-corner" onClick={e => e.stopPropagation()}>{corner}</span>}
    </>
  );
  if (to) return <Link to={to} className={cls} style={style}>{body}</Link>;
  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={event.name}
      className={cls}
      style={style}
      onClick={onClick}
      onKeyDown={(e: KeyboardEvent) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick?.(); }
      }}
    >
      {body}
    </div>
  );
}
