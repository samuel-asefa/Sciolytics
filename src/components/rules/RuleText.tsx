import type { ReactNode } from 'react';
import { BookOpenCheck, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Division } from '../../lib/events';
import type { RuleLine } from '../../lib/rulesFormat';
import { officialPage, savedManuals } from '../../lib/rulesManual';

/** Text with **bold** and, while searching, the matched words marked. */
export function RuleText({ text, find }: { text: string; find?: string[] }) {
  return <>{text.split(/(\*\*[^*]+\*\*)/).map((part, i) => part.startsWith('**') ? <strong key={i}><Marked text={part.slice(2, -2)} find={find} /></strong> : <Marked key={i} text={part} find={find} />)}</>;
}

function Marked({ text, find }: { text: string; find?: string[] }): ReactNode {
  if (!find?.length) return text;
  const re = new RegExp(`(${find.map(f => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return text.split(re).map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p));
}

/** A rule number that opens the page it's on: in the student's own copy if they've added one, else on soinc.org. */
export function RuleRef({ value, division, page }: { value: string; division: Division; page: number }) {
  if (savedManuals().includes(division)) {
    return <Link className="rl-ref" to={`/rules/manual?d=${division}&page=${page}`} title={`Open page ${page} of your manual`}>{value}</Link>;
  }
  return (
    <a className="rl-ref" href={officialPage(division, page)} target="_blank" rel="noreferrer" title={`Page ${page} of the official Division ${division} manual`}>
      {value}<span className="visually-hidden"> (opens page {page} of the official manual)</span>
    </a>
  );
}

export function RuleTags({ line }: { line: RuleLine }) {
  return (
    <>
      {line.isNew && <span className="rl-tag is-new">New</span>}
      {line.level === 'S' && <span className="rl-tag">State and Nationals</span>}
      {line.level === 'N' && <span className="rl-tag">Nationals</span>}
    </>
  );
}

/** The two ways into the real manual, and why we don't host it. */
export function ManualLinks({ division, page }: { division: Division; page?: number }) {
  const own = savedManuals().includes(division);
  return (
    <div className="rl-links">
      <a className="rl-link" href={officialPage(division, page ?? 1)} target="_blank" rel="noreferrer">
        <ExternalLink size={16} />
        <span><b>Official Division {division} manual</b>{page ? `Page ${page} on soinc.org` : 'Free PDF on soinc.org'}</span>
      </a>
      <Link className="rl-link" to={`/rules/manual?d=${division}${page ? `&page=${page}` : ''}`}>
        <BookOpenCheck size={16} />
        <span><b>{own ? 'Your copy' : 'Read your own copy here'}</b>{own ? 'Saved in this browser' : 'Search it and jump to any event'}</span>
      </Link>
    </div>
  );
}
