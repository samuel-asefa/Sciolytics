import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { Division } from '../../lib/events';
import '../models/models.css'; // here too, so the placeholder has its height before the viewer arrives

const ModelViewer = lazy(() => import('../models/ModelViewer'));

/** Fetches the 3D code only once the model is about to be on screen. */
export default function ModelSection({ name, title, division }: { name: string; title: string; division: Division }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const wait = <div className="mv mv-wait"><span className="ui-skeleton" /></div>;
  return <div ref={box}>{near ? <Suspense fallback={wait}><ModelViewer key={name + division} name={name} title={title} division={division} /></Suspense> : wait}</div>;
}
