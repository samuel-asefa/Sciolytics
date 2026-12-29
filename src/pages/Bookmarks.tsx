import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bookmark as BookmarkIcon, Trash2, Eye, EyeOff, Layers } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import Bunsen from '../components/Bunsen';
import QuestionText from '../components/QuestionText';
import { useAuth } from '../contexts/AuthContext';
import { firestoreService, type BookmarkedQuestion } from '../services/firestoreService';
import { studyService } from '../services/studyService';
import { useToast } from '../components/Toast';
import PageLoadingScreen from '../components/PageLoadingScreen';
import { eventMeta } from '../lib/events';
import type { Timestamp } from 'firebase/firestore';

export default function Bookmarks() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const uid = currentUser?.uid ?? '';
  const [bookmarks, setBookmarks] = useState<BookmarkedQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [pickedEvent, setEventFilter] = useState('All');

  useEffect(() => {
    if (!uid) return;
    firestoreService.getBookmarks(uid)
      .then(b => setBookmarks(b.sort((x, y) => ((y.bookmarkedAt as Timestamp)?.seconds ?? 0) - ((x.bookmarkedAt as Timestamp)?.seconds ?? 0))))
      .catch(err => { console.error(err); toast('Could not load bookmarks', 'error'); })
      .finally(() => setLoading(false));
  }, [uid, toast]);

  const events = useMemo(() => Array.from(new Set(bookmarks.map(b => b.event))).sort(), [bookmarks]);
  // Removing an event's last bookmark takes its chip away, so go back to showing everything
  const eventFilter = events.includes(pickedEvent) ? pickedEvent : 'All';
  const visible = bookmarks.filter(b => eventFilter === 'All' || b.event === eventFilter);

  const remove = async (q: BookmarkedQuestion) => {
    setBookmarks(prev => prev.filter(b => b.id !== q.id));
    try { await firestoreService.toggleBookmark(uid, q); toast('Bookmark removed'); }
    catch { setBookmarks(prev => [q, ...prev]); toast('Could not remove bookmark', 'error'); }
  };

  const practice = () => {
    sessionStorage.setItem('testConfig', JSON.stringify({ ids: visible.map(b => b.id) }));
    sessionStorage.setItem('timeLimit', String(Math.max(5, visible.length)));
    sessionStorage.removeItem('unlimitedMode');
    sessionStorage.setItem('unansweredOnly', 'false');
    navigate('/practice/test');
  };

  const toCards = async () => {
    await studyService.markMissed(uid, visible.map(b => b.id));
    toast(`${visible.length} cards added to your mistakes deck`);
    navigate('/flashcards/mistakes');
  };

  if (loading) return <PageLoadingScreen loading label="Loading bookmarks" />;

  return (
    <div className="ui-page" style={{ maxWidth: 920 }}>
      <PageHead
        icon={BookmarkIcon}
        title="Bookmarks"
        actions={visible.length > 0 && <>
          <button className="ui-btn ui-btn-outline" onClick={toCards}><Layers size={16} /> Make flashcards</button>
          <button className="ui-btn ui-btn-ink" onClick={practice}>Practice {visible.length}</button>
        </>}
      >
        Questions you saved. Press <kbd className="ui-kbd">M</kbd> in any test to add one.
      </PageHead>

      {bookmarks.length === 0 ? (
        <div className="ui-card ui-empty">
          <Bunsen size={84} mood="sleep" />
          <h3>No bookmarks yet</h3>
          <p>Tap the bookmark on a question while you practice and it will be waiting here.</p>
          <Link to="/practice" className="ui-btn ui-btn-ink">Go practice</Link>
        </div>
      ) : (
        <>
          {events.length > 1 && (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
              <button className={`ui-chip${eventFilter === 'All' ? ' is-active' : ''}`} onClick={() => setEventFilter('All')}>All {bookmarks.length}</button>
              {events.map(e => (
                <button key={e} className={`ui-chip${eventFilter === e ? ' is-active' : ''}`} onClick={() => setEventFilter(e)}>
                  {e} {bookmarks.filter(b => b.event === e).length}
                </button>
              ))}
            </div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {visible.map(q => {
              const m = eventMeta(q.event);
              const open = revealed.has(q.id);
              return (
                <div key={q.id} className="ui-card" style={{ padding: 18, ['--ev' as string]: m.color }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span className="ev-glyph"><m.icon size={18} /></span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontFamily: 'var(--font-question)', fontSize: 16, lineHeight: 1.55, whiteSpace: 'pre-wrap' }}><QuestionText text={q.question} event={q.event} /></p>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>
                        <span className="ui-chip ui-chip-event">{q.event}</span>
                        {q.subtopic && <span className="ui-chip">{q.subtopic}</span>}
                        <span className={`ui-chip ${q.difficulty === 'Hard' ? 'ui-chip-danger' : q.difficulty === 'Easy' ? 'ui-chip-success' : 'ui-chip-warning'}`}>{q.difficulty}</span>
                      </div>
                      {open && (
                        <div style={{ marginTop: 12, padding: '12px 14px', borderRadius: 12, background: 'var(--bg-gray)', animation: 'popIn .2s var(--ease-out)' }}>
                          <p style={{ fontWeight: 500, fontSize: 15 }}>{q.correctAnswer}</p>
                          {q.explanation && <p style={{ marginTop: 6, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{q.explanation}</p>}
                        </div>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 2, flexShrink: 0 }}>
                      <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" title={open ? 'Hide answer' : 'Show answer'} onClick={() => setRevealed(s => { const n = new Set(s); if (open) n.delete(q.id); else n.add(q.id); return n; })}>
                        {open ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                      <button className="ui-btn ui-btn-ghost ui-btn-sm ui-btn-icon" title="Remove bookmark" onClick={() => remove(q)}><Trash2 size={16} /></button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
