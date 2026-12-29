import { Component, Suspense, type ErrorInfo, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Bunsen from './Bunsen';
import PageLoadingScreen from './PageLoadingScreen';

interface Props { path: string; children: ReactNode }

class Guard extends Component<Props, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(err: Error, info: ErrorInfo) { console.error('This page stopped working:', err, info.componentStack); }
  // Whatever broke may still be broken in this tab, so the next page loads from scratch
  componentDidUpdate(before: Props) { if (this.state.failed && before.path !== this.props.path) window.location.reload(); }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="ui-page">
        <div className="ui-empty" role="alert" style={{ minHeight: '56vh' }}>
          <Bunsen size={150} mood="think" />
          <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}>This page didn’t load</h1>
          <p>Something went wrong. Refreshing usually fixes it.</p>
          <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button className="ui-btn ui-btn-ink" onClick={() => window.location.reload()}>Refresh</button>
            <a href="/" className="ui-btn ui-btn-outline">Go home</a>
          </div>
        </div>
      </div>
    );
  }
}

/** The loading screen while a page's code arrives, and a refresh button instead of an empty screen if it breaks. */
export default function PageGuard({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return <Guard path={pathname}><Suspense fallback={<PageLoadingScreen loading />}>{children}</Suspense></Guard>;
}
