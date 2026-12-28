import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyRound } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import Bunsen from '../components/Bunsen';
import { useToast } from '../components/Toast';
import './Info.css';

/** Opens a shared test link or a partner session from whatever the user pastes. */
export default function LoadTest() {
  const [value, setValue] = useState('');
  const navigate = useNavigate();
  const toast = useToast();

  const open = (e: React.FormEvent) => {
    e.preventDefault();
    const v = value.trim();
    const link = v.match(/\/(test|partner)\/([A-Za-z0-9_-]+)/);
    if (link) navigate(`/${link[1]}/${link[2]}`);
    else if (/^[A-Za-z0-9]{6}$/.test(v)) navigate(`/partner/${v.toUpperCase()}`);
    else if (/^[A-Za-z0-9_-]{12,}$/.test(v)) navigate(`/test/${v}`);
    else toast('That doesn’t look like a test link or code', 'error');
  };

  return (
    <div className="ui-page info info-narrow">
      <PageHead icon={KeyRound} title="Open a shared test">Paste the link or code someone sent you.</PageHead>
      <form className="info-ask" onSubmit={open}>
        <Bunsen size={92} shadow={false} mood="wow" />
        <input className="ui-input info-code" value={value} onChange={e => setValue(e.target.value)} placeholder="Link or code" aria-label="Test link or code" required autoFocus />
        <button className="ui-btn ui-btn-white ui-btn-lg">Open test</button>
      </form>
    </div>
  );
}
