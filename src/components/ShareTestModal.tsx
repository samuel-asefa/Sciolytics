import { useState, useEffect } from 'react';
import { Globe, Send, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import Bunsen from './Bunsen';
import { useAuth } from '../contexts/AuthContext';
import { useChatFeed } from '../contexts/ChatContext';
import { chatService, GENERAL } from '../services/chatService';
import { firestoreService, type Team, type CustomTest } from '../services/firestoreService';

interface ShareTestModalProps {
  test: CustomTest;
  onClose: () => void;
  onShared?: () => void;
}

export default function ShareTestModal({ test, onClose, onShared }: ShareTestModalProps) {
  const { currentUser } = useAuth();
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTeamId, setSelectedTeamId] = useState('');
  const [shareType, setShareType] = useState<'chat' | 'assignment'>('chat');
  const [channelId, setChannelId] = useState(GENERAL);
  const chat = useChatFeed();
  const uid = currentUser?.uid ?? '';
  // Announcement channels only take posts from whoever runs the team
  const channels = (chat.feed(selectedTeamId).channels ?? []).filter(c => c.kind === 'chat' || teams.find(t => t.id === selectedTeamId)?.ownerId === uid);
  const channel = channels.find(c => c.id === channelId) ?? channels[0];
  const [message, setMessage] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (currentUser) loadTeams();
  }, [currentUser]);

  const loadTeams = async () => {
    if (!currentUser) return;
    try {
      const userTeams = await firestoreService.getUserTeams(currentUser.uid);
      setTeams(userTeams);
      if (userTeams.length > 0) setSelectedTeamId(userTeams[0].id);
    } catch (err) {
      console.error('Failed to load teams', err);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    if (!currentUser || !selectedTeamId || !test.id) return;
    setSaving(true);
    setFailed(false);
    try {
      // Make test public so team members can access it
      if (!test.isPublic) {
        await firestoreService.updateCustomTest(test.id, { isPublic: true });
      }

      if (shareType === 'chat') {
        const name = (await firestoreService.getProfile(currentUser.uid)).fullName || currentUser.displayName || 'Teammate';
        await chatService.send(selectedTeamId, channel?.id ?? GENERAL, { uid: currentUser.uid, name }, { content: message.trim(), test: { id: test.id, title: test.title || 'Untitled test' } });
      } else {
        await firestoreService.addAssignment(selectedTeamId, {
          title: `Test: ${test.title}`,
          description: message.trim() || (test.description || 'Complete this custom test.'),
          dueDate: dueDate,
          customTestId: test.id,
        });
      }

      setDone(true);
      if (onShared) onShared();
    } catch (err) {
      console.error('Error sharing test', err);
      setFailed(true);
    } finally {
      setSaving(false);
    }
  };

  const teamName = teams.find(t => t.id === selectedTeamId)?.name ?? '';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="ui-modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="ui-modal dlg" role="dialog" aria-modal="true" aria-labelledby="share-title">
        <header className="dlg-head">
          <div><h2 id="share-title">Share with a team</h2><p>{test.title || 'Untitled test'}</p></div>
          <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </header>

        {done ? (
          <div className="ui-empty">
            <Bunsen size={96} mood="cheer" />
            <h3>{shareType === 'chat' ? 'Posted' : 'Assigned'}</h3>
            <p>{teamName} can take it now.</p>
            <div className="dlg-row"><Link to={shareType === 'chat' ? `/teams?team=${selectedTeamId}&tab=chat&channel=${channel?.id ?? GENERAL}` : `/teams?team=${selectedTeamId}&tab=assignments`} className="ui-btn ui-btn-ink" onClick={onClose}>{shareType === 'chat' ? 'Open the chat' : 'See assignments'}</Link><button className="ui-btn ui-btn-soft" onClick={onClose}>Close</button></div>
          </div>
        ) : loading ? (
          <div className="dlg-body"><div className="ui-skeleton" style={{ height: 44, borderRadius: 12 }} /><div className="ui-skeleton" style={{ height: 96, borderRadius: 12 }} /></div>
        ) : teams.length === 0 ? (
          <div className="ui-empty">
            <Bunsen size={96} mood="think" />
            <h3>You’re not on a team yet</h3>
            <p>Join one with a code, or start your own.</p>
            <Link to="/teams" className="ui-btn ui-btn-ink" onClick={onClose}>Open Teams</Link>
          </div>
        ) : (
          <>
            <div className="dlg-body">
              <label><span className="ui-label">Team</span>
                <select className="ui-input" value={selectedTeamId} onChange={e => setSelectedTeamId(e.target.value)}>{teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
              </label>
              <div><span className="ui-label">Share as</span>
                <div className="ui-segment dlg-segment">
                  {(['chat', 'assignment'] as const).map(type => <button key={type} type="button" className={shareType === type ? 'is-active' : ''} onClick={() => setShareType(type)}>{type === 'chat' ? 'Chat message' : 'Assignment'}</button>)}
                </div>
              </div>
              {shareType === 'chat' && channels.length > 1 && (
                <label><span className="ui-label">Channel</span>
                  <select className="ui-input" value={channel?.id} onChange={e => setChannelId(e.target.value)}>{channels.map(c => <option key={c.id} value={c.id}>#{c.name}</option>)}</select>
                </label>
              )}
              {shareType === 'assignment' && <label><span className="ui-label">Due date</span><input className="ui-input" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} /></label>}
              <label><span className="ui-label">{shareType === 'chat' ? 'Message (optional)' : 'Instructions (optional)'}</span>
                <textarea className="ui-input" rows={3} value={message} onChange={e => setMessage(e.target.value)} placeholder={shareType === 'chat' ? 'Try the first ten before practice' : 'Take this before Thursday’s practice'} />
              </label>
              {!test.isPublic && <p className="dlg-note"><Globe size={18} aria-hidden="true" /> Sharing makes this test public, so it will also be listed in Community.</p>}
              {failed && <p className="dlg-note is-bad" role="alert">That didn’t go through. Check your connection and try again.</p>}
            </div>
            <footer className="dlg-foot">
              <button className="ui-btn ui-btn-ghost" onClick={onClose} disabled={saving}>Cancel</button>
              <button className="ui-btn ui-btn-ink" onClick={handleShare} disabled={saving}><Send size={16} /> {saving ? 'Sharing…' : `Share to ${teamName}`}</button>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
