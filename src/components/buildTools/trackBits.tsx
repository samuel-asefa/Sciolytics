import type { CSSProperties, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

/** One slider with its value written out */
export function Slide({ label, value, min, max, step, show, help, middle, onChange }: { label: string; value: number; min: number; max: number; step: number; show: string; help?: string; /** Zero is in the middle, so the bar fills from there */ middle?: boolean; onChange: (v: number) => void }) {
  const at = ((value - min) / (max - min)) * 100;
  return (
    <label className={`mv-slide bt-slide${middle ? ' is-mid' : ''}`}>
      <span>{label}<output>{show}</output></span>
      <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={show} style={{ '--at': `${at}%`, '--lo': `${Math.min(50, at)}%`, '--hi': `${Math.max(50, at)}%` } as CSSProperties} onChange={e => onChange(Number(e.target.value))} />
      {help && <small>{help}</small>}
    </label>
  );
}

export function Sliders({ title, children }: { title: string; children: ReactNode }) {
  return <fieldset className="bt-sliders"><legend>{title}</legend>{children}</fieldset>;
}

/** The answer, in words, with an icon so it never rests on color alone */
export function Verdict({ kind, icon: Icon, title, children }: { kind: 'good' | 'warn' | 'bad'; icon: LucideIcon; title: string; children?: ReactNode }) {
  return (
    <div className={`bt-verdict is-${kind}`} role="status">
      <Icon size={22} aria-hidden="true" />
      <div><b>{title}</b>{children && <p>{children}</p>}</div>
    </div>
  );
}

export function Reads({ items }: { items: { label: string; value: string; note?: string }[] }) {
  return (
    <dl className="bt-reads">
      {items.map(i => <div key={i.label}><dt>{i.label}</dt><dd className="ui-tnum">{i.value}</dd>{i.note && <dd className="bt-read-note">{i.note}</dd>}</div>)}
    </dl>
  );
}
