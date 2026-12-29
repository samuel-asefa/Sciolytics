import { useEffect } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

/** A titled window over the page. Closes on Escape, the X or a click outside. */
export function Dialog({ title, sub, onClose, onSubmit, children, foot }: { title: string; sub?: string; onClose: () => void; onSubmit?: () => void; children: ReactNode; foot?: ReactNode }) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', key, true);
    return () => window.removeEventListener('keydown', key, true);
  }, [onClose]);
  const submit = (e: FormEvent) => { e.preventDefault(); onSubmit?.(); };
  return createPortal(
    <div className="ui-modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <form className="ui-modal dlg" role="dialog" aria-modal="true" aria-label={title} onSubmit={submit}>
        <header className="dlg-head">
          <div><h2>{title}</h2>{sub && <p>{sub}</p>}</div>
          <button type="button" className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </header>
        <div className="dlg-body">{children}</div>
        {foot && <footer className="dlg-foot">{foot}</footer>}
      </form>
    </div>,
    document.body,
  );
}
