import { useEffect, useRef } from 'react';
import { useTheme, type BackgroundStyle } from '../contexts/ThemeContext';
import type { Mode, Mounted } from './backgrounds/core';
import './BackgroundRenderer.css';

/** Runs a scene on the canvas, rebuilt whenever the theme changes. The scenes load on demand. */
function useScene(name: BackgroundStyle, mode: Mode, animate: boolean) {
  const ref = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Mounted | null>(null);
  const { theme, brightness } = useTheme();
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || name === 'static-gradient') return;
    let gone = false;
    import('./backgrounds').then(m => { if (!gone) scene.current = m.start(canvas, name, mode, animate); }).catch(() => { /* decoration only */ });
    return () => { gone = true; scene.current?.stop(); scene.current = null; };
  }, [name, mode, animate, theme, brightness]);
  return { ref, scene };
}

/** The visitor's chosen background: fixed behind the app, or filling a section when `hero` is set. */
export default function BackgroundRenderer({ hero = false }: { hero?: boolean }) {
  const { bgStyle } = useTheme();
  if (bgStyle === 'static-gradient') return null;
  return <Backdrop key={bgStyle} name={bgStyle} hero={hero} />;
}

function Backdrop({ name, hero }: { name: BackgroundStyle; hero: boolean }) {
  const { ref } = useScene(name, hero ? 'hero' : 'page', true);
  return <canvas ref={ref} className={`backdrop${hero ? ' is-hero' : ''}`} aria-hidden="true" />;
}

/** Small preview for Settings; moves while the pointer is over it. */
export function BackgroundThumb({ name }: { name: BackgroundStyle }) {
  const { ref, scene } = useScene(name, 'thumb', false);
  return <canvas ref={ref} aria-hidden="true" onPointerEnter={() => scene.current?.play(true)} onPointerLeave={() => scene.current?.play(false)} />;
}
