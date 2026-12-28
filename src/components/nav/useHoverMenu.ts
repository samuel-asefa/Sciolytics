import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent, PointerEvent } from 'react';

/**
 * One dropdown open at a time. A mouse opens it by pointing and a click keeps
 * it open; touch and keyboard toggle it. (A tap also fires enter events, so
 * those are ignored unless they come from a mouse.)
 */
export function useHoverMenu(resetOn: string) {
  const [open, setOpen] = useState<string | null>(null);
  const [lean, setLean] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => { setOpen(null); }, [resetOn]);
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (!(e.target as HTMLElement).closest('[data-menu]')) setOpen(null); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const area = useCallback((id: string, hasMenu = true) => ({
    'data-menu': '',
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(timer.current);
      setLean(id);
      setOpen(hasMenu ? id : null);
    },
    onPointerLeave: (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      setLean(null);
      timer.current = setTimeout(() => setOpen(null), 160);
    },
  }), []);

  const toggle = useCallback((id: string) => (e: MouseEvent) => {
    const mouse = (e.nativeEvent as unknown as { pointerType?: string }).pointerType === 'mouse';
    setOpen(o => (o === id && !mouse ? null : id));
  }, []);

  return { open, lean, area, toggle, close: () => setOpen(null) };
}
