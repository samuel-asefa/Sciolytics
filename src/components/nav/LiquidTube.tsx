import { useEffect, useRef } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { mountLiquid, type Liquid, type Span } from './liquid';

interface LiquidTubeProps {
  /** `data-tab` of the child the liquid should fill, or null for a drained tube */
  active: string | null;
  /** `data-tab` the pointer is on, which the liquid leans toward */
  lean?: string | null;
  label: string;
  className?: string;
  cork?: boolean;
  children: ReactNode;
}

/** A corked test tube on its side. Children carry `data-tab`; the liquid finds them. */
export default function LiquidTube({ active, lean = null, label, className = '', cork = true, children }: LiquidTubeProps) {
  const box = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const liquid = useRef<Liquid | null>(null);
  const activeRef = useRef(active);
  const lastX = useRef(0);
  const { theme, brightness } = useTheme();
  activeRef.current = active;

  const spanOf = (id: string | null): Span | null => {
    const el = id ? box.current?.querySelector<HTMLElement>(`[data-tab="${id}"]`) : null;
    const c = canvas.current;
    if (!el || !c) return null;
    const a = el.getBoundingClientRect(), b = c.getBoundingClientRect();
    return { x: a.left - b.left, w: a.width };
  };

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const l = mountLiquid(c, window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    liquid.current = l;
    const fit = () => { l.resize(); l.fill(spanOf(activeRef.current), true); };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(c);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => { ro.disconnect(); l.stop(); liquid.current = null; };
  }, []);

  useEffect(() => {
    const css = getComputedStyle(document.documentElement);
    const v = (n: string) => css.getPropertyValue(n).trim();
    liquid.current?.paint({ fill: v('--primary-color'), deep: v('--primary-color-dark'), bright: v('--bright') });
  }, [theme, brightness]);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    liquid.current?.fill(spanOf(active));
  }, [active]);

  useEffect(() => { liquid.current?.lift(spanOf(lean)); }, [lean]);

  const stir = (e: PointerEvent) => {
    const r = canvas.current?.getBoundingClientRect();
    if (!r) return;
    const x = e.clientX - r.left, dx = x - lastX.current;
    lastX.current = x;
    if (Math.abs(dx) < 60) liquid.current?.poke(x, Math.min(46, Math.abs(dx) * 5));
  };

  return (
    <nav ref={box} className={`tube ${className}`} aria-label={label} onPointerMove={stir}>
      <span className="tube-glass" aria-hidden="true"><canvas ref={canvas} /></span>
      {cork && (
        <svg className="tube-cork" viewBox="0 0 30 60" aria-hidden="true" focusable="false">
          <rect x="0" y="1" width="9" height="58" rx="4.5" className="tube-rim" />
          <path d="M9 12L25 8.600A4 4 0 0 1 30 12.500V47.500A4 4 0 0 1 25 51.400L9 48Z" fill="#d9a066" />
          <path d="M9 36L30 38V47.500A4 4 0 0 1 25 51.400L9 48Z" fill="#b87f49" />
          <g fill="#a86f3c"><circle cx="15" cy="19" r="1.500" /><circle cx="23" cy="25" r="1.800" /><circle cx="17" cy="31" r="1.200" /><circle cx="25" cy="16" r="1.100" /></g>
        </svg>
      )}
      <div className="tube-tabs">{children}</div>
    </nav>
  );
}
