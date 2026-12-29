import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, Minus, Plus, Square, Timer, TriangleAlert } from 'lucide-react';
import type { Division } from '../../lib/events';
import type { BuildTool, Field, Group, Value, Values } from '../../lib/buildTools/types';
import { tidy } from '../../lib/buildTools/tools';

type Change = (id: string, value: Value) => void;

const parse = (s: string): number | null => {
  const x = Number(s.trim().replace(',', '.'));
  return s.trim() === '' || !Number.isFinite(x) ? null : x;
};

/** A number you type. Keeps the text as typed, so "12." doesn't jump while you're still going. */
export function NumberInput({ value, onChange, unit, placeholder, min, max, id, describedBy, readOnly }: {
  value: number | null; onChange: (v: number | null) => void; unit?: string; placeholder?: string; min?: number; max?: number; id?: string; describedBy?: string; readOnly?: boolean;
}) {
  const [text, setText] = useState(value === null ? '' : String(value));
  useEffect(() => { setText(t => (parse(t) === value ? t : value === null ? '' : String(value))); }, [value]);
  return (
    <span className="bt-num">
      <input
        id={id} className="ui-input ui-tnum" type="text" inputMode="decimal" autoComplete="off" value={text} placeholder={placeholder}
        aria-describedby={describedBy} readOnly={readOnly}
        onChange={e => {
          const s = e.target.value.replace(/[^\d.,]/g, '');
          setText(s);
          const x = parse(s);
          onChange(x === null ? null : Math.min(max ?? Infinity, x));
        }}
        onBlur={() => {
          const x = parse(text);
          const fixed = x === null ? null : Math.max(min ?? 0, Math.min(max ?? Infinity, x));
          setText(fixed === null ? '' : String(fixed));
          if (fixed !== value) onChange(fixed);
        }}
      />
      {unit && <span className="bt-unit" aria-hidden="true">{unit}</span>}
    </span>
  );
}

/** Tap to start, tap to stop, and the time lands in the box. */
function Stopwatch({ onStop, onRun }: { onStop: (seconds: number) => void; onRun: (on: boolean) => void }) {
  const [since, setSince] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (since === null) return;
    let frame = 0;
    const tick = () => { setNow(performance.now()); frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [since]);
  if (since === null) {
    return <button type="button" className="ui-btn ui-btn-outline bt-timer" onClick={() => { const t = performance.now(); setNow(t); setSince(t); onRun(true); }}><Timer size={16} /> Timer</button>;
  }
  return (
    <button type="button" className="bt-timing" onClick={() => { onStop(Math.round((performance.now() - since) / 10) / 100); setSince(null); onRun(false); }}>
      <Square size={16} fill="currentColor" /> Stop <span className="ui-tnum" aria-hidden="true">{(Math.max(0, now - since) / 1000).toFixed(2)} s</span>
    </button>
  );
}

function NumberField({ field: f, value, division, onChange }: { field: Field; value: number | null; division: Division; onChange: Change }) {
  const id = useId();
  const [timing, setTiming] = useState(false);
  const range = f.range?.(division);
  const outside = range && value !== null && (value < range[0] || value > range[1]);
  const limit = range && (range[0] > 0 ? `The rules use ${tidy(range[0])} to ${tidy(range[1])} ${f.unit ?? ''}` : `The rules allow up to ${tidy(range[1])} ${f.unit ?? ''}`).trim();
  return (
    <div className={`bt-field${f.timer ? ' has-timer' : ''}`}>
      <label htmlFor={id}>{f.label}{f.optional && <span className="bt-opt">optional</span>}</label>
      <div className="bt-field-row">
        {!timing && <NumberInput id={id} value={value} unit={f.unit} min={f.min} max={f.max} placeholder={f.example !== undefined ? String(f.example) : undefined} describedBy={outside || f.help ? `${id}-note` : undefined} onChange={x => onChange(f.id, x)} />}
        {f.timer && <Stopwatch onRun={setTiming} onStop={s => onChange(f.id, s)} />}
      </div>
      {outside ? <p id={`${id}-note`} className="bt-help is-warn"><TriangleAlert size={13} /> {limit}</p> : f.help && <p id={`${id}-note`} className="bt-help">{f.help}</p>}
    </div>
  );
}

function CountField({ field: f, value, onChange }: { field: Field; value: number; onChange: Change }) {
  const step = f.step ?? 1;
  const to = (x: number) => onChange(f.id, Math.max(f.min ?? 0, Math.min(f.max ?? 99, x)));
  return (
    <div className="bt-field" role="group" aria-label={f.label}>
      <span className="bt-label">{f.label}</span>
      <div className="bt-count">
        <button type="button" onClick={() => to(value - step)} disabled={value <= (f.min ?? 0)} aria-label={`Fewer: ${f.label}`}><Minus size={16} /></button>
        <output className="ui-tnum" aria-live="polite">{tidy(value, 1)}</output>
        <button type="button" onClick={() => to(value + step)} disabled={value >= (f.max ?? 99)} aria-label={`More: ${f.label}`}><Plus size={16} /></button>
      </div>
      {f.help && <p className="bt-help">{f.help}</p>}
    </div>
  );
}

function OneField({ field: f, values, division, onChange }: { field: Field; values: Values; division: Division; onChange: Change }) {
  const v = values[f.id];
  if (f.kind === 'count') return <CountField field={f} value={Number(v ?? 0)} onChange={onChange} />;
  if (f.kind === 'number') return <NumberField field={f} value={typeof v === 'number' ? v : null} division={division} onChange={onChange} />;
  if (f.kind === 'pick') {
    return (
      <div className="bt-field is-wide">
        <span className="bt-label">{f.label}</span>
        <div className="ui-segment" role="group" aria-label={f.label}>
          {f.options!.map(o => <button key={o.id} type="button" className={v === o.id ? 'is-active' : ''} aria-pressed={v === o.id} onClick={() => onChange(f.id, o.id)}>{o.label}</button>)}
        </div>
        {f.help && <p className="bt-help">{f.help}</p>}
      </div>
    );
  }
  return (
    <label className="bt-check is-wide">
      <span><b>{f.label}</b>{f.help && <span>{f.help}</span>}</span>
      <input type="checkbox" role="switch" className="ui-switch" checked={v === true} onChange={e => onChange(f.id, e.target.checked)} />
    </label>
  );
}

/** Something in a closed group that isn't at its usual setting */
const inUse = (g: Group, v: Values) => g.fields.filter(f => {
  const x = v[f.id];
  return x !== null && x !== undefined && x !== (f.value ?? null);
}).length;

function FormGroup({ group: g, values, division, onChange, startOpen }: { group: Group; values: Values; division: Division; onChange: Change; startOpen: boolean }) {
  const [open, setOpen] = useState(startOpen);
  const id = useId();
  const used = g.fold ? inUse(g, values) : 0;
  const fields = g.fields.filter(f => !f.show || f.show(values));
  if (!fields.length) return null;
  return (
    <section className="bt-group" aria-labelledby={id}>
      {g.fold ? (
        <h3 id={id}><button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)}>{g.title}{!open && used > 0 && <span className="ui-chip">{used} set</span>}<ChevronDown size={18} className={open ? 'is-open' : ''} /></button></h3>
      ) : <h3 id={id}>{g.title}</h3>}
      {(open || !g.fold) && (
        <>
          {g.note && <p className="bt-group-note">{g.note}</p>}
          <div className="bt-fields">{fields.map(f => <OneField key={f.id} field={f} values={values} division={division} onChange={onChange} />)}</div>
        </>
      )}
    </section>
  );
}

export default function RunForm({ tool, values, division, onChange, build, builds, note, onBuild, onNote }: {
  tool: BuildTool; values: Values; division: Division; onChange: Change;
  build: string; builds: string[]; note: string; onBuild: (s: string) => void; onNote: (s: string) => void;
}) {
  const list = useId();
  // Penalties left on from the last run should be in view
  const first = useRef(values);
  return (
    <div className="bt-form">
      {tool.groups.map(g => <FormGroup key={g.title} group={g} values={values} division={division} onChange={onChange} startOpen={!g.fold || inUse(g, first.current) > 0} />)}
      <section className="bt-group">
        <h3>Label it</h3>
        <div className="bt-fields">
          <label className="bt-field">
            <span className="bt-label">Version <span className="bt-opt">optional</span></span>
            <input className="ui-input" value={build} maxLength={24} list={list} placeholder="v2, lighter base" onChange={e => onBuild(e.target.value)} />
            <datalist id={list}>{builds.map(b => <option key={b} value={b} />)}</datalist>
          </label>
          <label className="bt-field">
            <span className="bt-label">Note <span className="bt-opt">optional</span></span>
            <input className="ui-input" value={note} maxLength={140} placeholder="New skirt, fresh batteries" onChange={e => onNote(e.target.value)} />
          </label>
        </div>
      </section>
    </div>
  );
}
