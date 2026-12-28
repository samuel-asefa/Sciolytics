import { Link } from 'react-router-dom';
import Bunsen from '../components/Bunsen';

export default function NotFound() {
  return (
    <div className="ui-page">
      <div className="ui-empty" style={{ minHeight: '56vh' }}>
        <Bunsen size={150} mood="wow" />
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}>
          This page doesn’t exist
        </h1>
        <p>The link may be old, or the page may have moved.</p>
        <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" className="ui-btn ui-btn-ink">Go home</Link>
          <Link to="/wiki" className="ui-btn ui-btn-outline">Browse the wiki</Link>
        </div>
      </div>
    </div>
  );
}
