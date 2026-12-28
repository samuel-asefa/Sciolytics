import { useEffect, useState } from 'react';
import Bunsen from './Bunsen';
import '../styles/layout.css';

function Loader({ size, label }: { size: number; label?: string }) {
  return (
    <div className="loader">
      <Bunsen size={size} />
      <span className="loader-bar" />
      {label && <span className="loader-label">{label}</span>}
    </div>
  );
}

/**
 * Full-screen splash used only while the app boots (auth resolving).
 * Router-independent so it can render above <BrowserRouter>.
 */
export function BootSplash() {
  return (
    <div className="boot-splash" role="status" aria-live="polite">
      <Loader size={92} />
      <span className="visually-hidden">Loading Sciolytics…</span>
    </div>
  );
}

/**
 * In-page loader. Waits 180ms before showing so fast loads never flash,
 * and renders inside the page (no full-screen takeover on every route).
 */
export default function PageLoadingScreen({ loading, label }: { loading: boolean; label?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!loading) { setShow(false); return; }
    const t = setTimeout(() => setShow(true), 180);
    return () => clearTimeout(t);
  }, [loading]);

  if (!loading || !show) return null;
  return <div className="page-loader" role="status" aria-live="polite"><Loader size={72} label={label ?? 'Loading'} /></div>;
}
