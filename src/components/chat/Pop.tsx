import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';

/** A menu next to whatever opened it. On phones it rises from the bottom of the screen instead. */
export default function Pop({ at, label, className = '', onClose, children }: { at: DOMRect; label: string; className?: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useLayoutEffect(() => {
    const box = ref.current!;
    const place = () => {
      const { offsetWidth: w, offsetHeight: h } = box;
      // Low on the screen, such as the message box: open upward, clear of the dock
      const below = at.bottom + 6 + h <= window.innerHeight - 8 && (at.top < window.innerHeight * 0.65 || at.top - 6 - h < 8);
      const y = below ? at.bottom + 6 : at.top - 6 - h;
      setPos({
        x: Math.max(8, Math.min(at.left < window.innerWidth / 2 ? at.left : at.right - w, window.innerWidth - w - 8)),
        y: Math.max(8, Math.min(y, window.innerHeight - h - 8)),
      });
    };
    place();
    const watch = new ResizeObserver(place);
    watch.observe(box);
    return () => watch.disconnect();
  }, [at]);

  useEffect(() => {
    const from = document.activeElement as HTMLElement | null;
    const box = ref.current!;
    if (!box.contains(from)) (box.querySelector<HTMLElement>('[data-focus]') ?? box).focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); close.current(); }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      const items = [...box.querySelectorAll<HTMLElement>('[role="menuitem"]')];
      if (!items.length) return;
      e.preventDefault();
      const i = items.indexOf(document.activeElement as HTMLElement);
      items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
    };
    box.addEventListener('keydown', key);
    return () => {
      box.removeEventListener('keydown', key);
      if (box.contains(document.activeElement) || document.activeElement === document.body) from?.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <div className="ch-shade" onPointerDown={e => { if (e.target === e.currentTarget) { e.preventDefault(); onClose(); } }}>
      <div ref={ref} className={`ch-pop ${className}`} role="dialog" aria-label={label} tabIndex={-1} style={{ left: pos?.x ?? 0, top: pos?.y ?? 0, visibility: pos ? undefined : 'hidden' }}>{children}</div>
    </div>,
    document.body,
  );
}
