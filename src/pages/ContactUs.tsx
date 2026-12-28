import { useState } from 'react';
import { Github, Mail } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { PageHead } from '../components/PageHead';
import { SUPPORT_EMAIL } from '../lib/site';
import './Info.css';

const TOPICS = ['Wrong or unclear question', 'Something is broken', 'Feature idea', 'Question about my account', 'Something else'];

/** There's no mail server behind the site, so the form writes the email and the visitor sends it. */
export default function ContactUs() {
  const { currentUser } = useAuth();
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [name, setName] = useState(currentUser?.displayName ?? '');

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Sciolytics: ${topic}`)}&body=${encodeURIComponent(`${message.trim()}\n\n${name.trim()}`)}`;
  };

  return (
    <div className="ui-page info info-narrow">
      <PageHead icon={Mail} title="Contact us">Questions, bugs and corrections are all welcome.</PageHead>
      <div className="info-split">
        <form className="panel info-form" onSubmit={send}>
          <label><span className="ui-label">Your name</span><input className="ui-input" value={name} onChange={e => setName(e.target.value)} autoComplete="name" /></label>
          <label><span className="ui-label">What’s it about?</span><select className="ui-input" value={topic} onChange={e => setTopic(e.target.value)}>{TOPICS.map(t => <option key={t}>{t}</option>)}</select></label>
          <label><span className="ui-label">Message</span><textarea className="ui-input" rows={7} required value={message} onChange={e => setMessage(e.target.value)} placeholder={topic === TOPICS[0] ? 'Paste the question and tell us what’s wrong with it' : ''} /></label>
          <div className="info-row"><button className="ui-btn ui-btn-ink ui-btn-lg">Open in email</button><span className="ui-muted">Sends from your own mail app</span></div>
        </form>
        <aside className="info-side">
          <a href={`mailto:${SUPPORT_EMAIL}`}><Mail size={20} /><span><b>Email</b>{SUPPORT_EMAIL}</span></a>
          <a href="https://github.com/samuel-asefa/Sciolytics/issues" target="_blank" rel="noreferrer"><Github size={20} /><span><b>GitHub issues</b>Best for bugs and feature ideas</span></a>
        </aside>
      </div>
    </div>
  );
}
