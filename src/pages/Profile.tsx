import { useEffect, useRef, useState } from 'react';
import { Bookmark, CircleCheck, CircleHelp, Download, Trash2, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHead } from '../components/PageHead';
import { useToast } from '../components/Toast';
import './Profile.css';
import { divisionFromGradYear } from '../lib/division';
import { useAuth } from '../contexts/AuthContext';
import { updateProfile } from 'firebase/auth';
import { Dialog } from '../components/Dialog';
import { accountService } from '../services/accountService';
import { firestoreService, type Team } from '../services/firestoreService';

interface UserProfile {
  fullName: string;
  location: string;
  school: string;
  graduationYear: string;
  division: string;
  bio: string;
}

const defaultProfile: UserProfile = { fullName: '', location: '', school: '', graduationYear: '', division: '', bio: '' };

export default function Profile() {
  const { currentUser } = useAuth();
  const toast = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [formData, setFormData] = useState<UserProfile>(defaultProfile);
  const [firestoreStats, setFirestoreStats] = useState({ questionsAnswered: 0, accuracy: 0, bookmarks: 0 });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!currentUser?.uid) return;

    firestoreService.getProfile(currentUser.uid).then(p => {
      const loaded: UserProfile = {
        fullName: (p.fullName as string) || currentUser.displayName || '',
        location: (p.location as string) || '',
        school: (p.school as string) || '',
        graduationYear: (p.graduationYear as string) || '',
        division: p.division === 'B' || p.division === 'C' ? p.division : '',
        bio: (p.bio as string) || '',
      };
      setProfile(loaded);
      setFormData(loaded);
    }).catch(console.error);

    firestoreService.getProgress(currentUser.uid).then(prog => {
      setFirestoreStats(prev => ({ ...prev, questionsAnswered: prog.questionsAnswered, accuracy: prog.accuracy }));
    }).catch(console.error);

    firestoreService.getBookmarks(currentUser.uid).then(bmarks => {
      setFirestoreStats(prev => ({ ...prev, bookmarks: bmarks.length }));
    }).catch(console.error);
  }, [currentUser]);

  const handleChange = (field: keyof UserProfile, value: string) => setFormData({ ...formData, [field]: value });

  const handleSave = async () => {
    if (!currentUser?.uid) return;
    setSaving(true);
    try {
      await firestoreService.saveProfile(currentUser.uid, formData as unknown as Record<string, string>);
      try {
        if (formData.division) localStorage.setItem(`sciolytics:division:${currentUser.uid}`, formData.division);
        else localStorage.removeItem(`sciolytics:division:${currentUser.uid}`);
      } catch { /* storage unavailable */ }
      if (formData.fullName && formData.fullName !== currentUser.displayName) {
        await updateProfile(currentUser, { displayName: formData.fullName });
      }
      setProfile(formData);
      setIsEditing(false);
      toast('Profile saved');
    } catch (error) {
      console.error('Failed to update profile:', error);
      toast('Could not save your profile. Try again.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => { setFormData(profile); setIsEditing(false); };

  const displayName = currentUser?.displayName || currentUser?.email?.split('@')[0] || 'User';
  const email = currentUser?.email || '';
  const photoURL = currentUser?.photoURL || '';

  const autoDivision = divisionFromGradYear(formData.graduationYear);
  const field = (key: keyof UserProfile, label: string, placeholder: string, max = 80) => (
    <label>
      <span className="ui-label">{label}</span>
      {isEditing
        ? <input className="ui-input" value={formData[key]} onChange={e => handleChange(key, e.target.value)} placeholder={placeholder} maxLength={max} />
        : <span className={`prof-value${profile[key] ? '' : ' is-empty'}`}>{profile[key] || 'Not set'}</span>}
    </label>
  );

  return (
    <div className="ui-page prof">
      <PageHead
        icon={UserRound}
        title="Profile"
        actions={isEditing
          ? <><button className="ui-btn ui-btn-ghost" onClick={handleCancel} disabled={saving}>Cancel</button><button className="ui-btn ui-btn-ink" onClick={handleSave} disabled={saving}>{saving ? 'Saving…' : 'Save'}</button></>
          : <button className="ui-btn ui-btn-ink" onClick={() => setIsEditing(true)}>Edit profile</button>}
      >
        Your name and division are used on teams and to filter questions.
      </PageHead>

      <section className="prof-top">
        {photoURL
          ? <img src={photoURL} alt="" className="prof-photo" referrerPolicy="no-referrer" />
          : <span className="prof-photo">{displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}</span>}
        <div><h2>{profile.fullName || displayName}</h2><p>{email}</p></div>
      </section>

      <section className="ui-stats prof-stats">
        <Link to="/analytics" className="ui-stat"><span className="ui-stat-label">Questions answered</span><span className="ui-stat-value">{firestoreStats.questionsAnswered.toLocaleString()}</span><CircleHelp className="ui-stat-ghost" strokeWidth={1.75} /></Link>
        <Link to="/analytics" className="ui-stat"><span className="ui-stat-label">Accuracy</span><span className="ui-stat-value">{firestoreStats.accuracy}%</span><CircleCheck className="ui-stat-ghost" strokeWidth={1.75} /></Link>
        <Link to="/bookmarks" className="ui-stat"><span className="ui-stat-label">Bookmarks</span><span className="ui-stat-value">{firestoreStats.bookmarks}</span><Bookmark className="ui-stat-ghost" strokeWidth={1.75} /></Link>
      </section>

      <section className="panel prof-form">
        {field('fullName', 'Full name', displayName)}
        {field('school', 'School', 'Your school')}
        {field('location', 'Location', 'City, state')}
        {field('graduationYear', 'Graduation year', '2028', 4)}
        <div className="prof-wide">
          <span className="ui-label">Division</span>
          {isEditing ? (
            <div className="ui-segment prof-div">
              <button type="button" className={formData.division === 'B' ? 'is-active' : ''} onClick={() => handleChange('division', 'B')}>Division B</button>
              <button type="button" className={formData.division === 'C' ? 'is-active' : ''} onClick={() => handleChange('division', 'C')}>Division C</button>
              <button type="button" className={formData.division === '' ? 'is-active' : ''} onClick={() => handleChange('division', '')}>Automatic</button>
            </div>
          ) : (
            <span className={`prof-value${profile.division || autoDivision ? '' : ' is-empty'}`}>{profile.division ? `Division ${profile.division}` : autoDivision ? `Division ${autoDivision}, from your graduation year` : 'Not set'}</span>
          )}
          <p className="prof-hint">The question bank opens on this division. Automatic uses your team, then your graduation year.</p>
        </div>
        <label className="prof-wide">
          <span className="ui-label">Bio</span>
          {isEditing
            ? <textarea className="ui-input" rows={4} value={formData.bio} onChange={e => handleChange('bio', e.target.value)} placeholder="Events, partners, favorite tournament" maxLength={400} />
            : <span className={`prof-value${profile.bio ? '' : ' is-empty'}`}>{profile.bio || 'Not set'}</span>}
        </label>
      </section>

      <YourData />
    </div>
  );
}

/** Download everything, or erase the account. */
function YourData() {
  const { currentUser } = useAuth();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const [asking, setAsking] = useState(false);
  const [owned, setOwned] = useState<Team[] | null>(null);
  const [typed, setTyped] = useState('');
  const [step, setStep] = useState('');
  // Links here arrive before the profile above has loaded
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    if (location.hash !== '#data') return;
    const t = setTimeout(() => section.current?.scrollIntoView(), 120);
    return () => clearTimeout(t);
  }, []);
  if (!currentUser) return null;

  const download = async () => {
    setBusy(true);
    try { await accountService.download(currentUser); toast('Your data is downloading'); }
    catch (e) { console.error(e); toast('Could not gather your data. Try again.', 'error'); }
    finally { setBusy(false); }
  };
  const ask = () => {
    setAsking(true); setTyped(''); setOwned(null);
    accountService.teamsToHandOver(currentUser.uid).then(setOwned, () => { setAsking(false); toast('Could not check your teams. Try again.', 'error'); });
  };
  const erase = async () => {
    if (typed.trim().toLowerCase() !== 'delete' || step) return;
    setStep('Waiting for Google');
    try {
      await accountService.deleteAccount(currentUser, { onStep: setStep });
      toast('Your account is deleted');
    } catch (e) {
      const code = (e as { code?: string }).code ?? '';
      console.error(e);
      toast(code === 'auth/user-mismatch' ? 'That was a different Google account' : /popup|cancelled/.test(code) ? 'Google sign-in was closed, so nothing was deleted' : 'Something stopped partway. Try again to finish.', 'error');
      setStep('');
    }
  };

  return (
    <section className="prof-data" id="data" ref={section}>
      <div className="section-head"><h2>Your data</h2></div>
      <div className="panel">
        <div><b>Download everything</b><p>Your profile, answers, notes, plans, tests and chat messages in one file.</p></div>
        <button className="ui-btn ui-btn-outline" onClick={download} disabled={busy}><Download size={16} /> {busy ? 'Gathering…' : 'Download'}</button>
      </div>
      <div className="panel">
        <div><b>Delete your account</b><p>Erases all of it for good. <Link to="/privacy#keep">What gets deleted</Link></p></div>
        <button className="ui-btn ui-btn-danger" onClick={ask}><Trash2 size={16} /> Delete account</button>
      </div>
      {asking && (
        <Dialog title="Delete your account?" onClose={() => { if (!step) setAsking(false); }} onSubmit={erase}
          foot={owned?.length === 0 ? <><button type="button" className="ui-btn ui-btn-ghost" onClick={() => setAsking(false)} disabled={!!step}>Keep it</button><button className="ui-btn ui-btn-danger" disabled={typed.trim().toLowerCase() !== 'delete' || !!step}>{step ? `${step}…` : 'Delete everything'}</button></> : undefined}>
          {!owned ? <div className="ui-skeleton" style={{ height: 80, borderRadius: 12 }} /> : owned.length > 0 ? (
            <>
              <p>Other people are on {owned.length === 1 ? 'a team you own' : 'teams you own'}. Make someone else the owner under People, or delete the team, then come back.</p>
              <div className="prof-teams">{owned.map(t => <Link key={t.id} to={`/teams?team=${t.id}&tab=people`} className="ui-btn ui-btn-soft">{t.name}</Link>)}</div>
            </>
          ) : (
            <>
              <p>Your answers, scores, notes, study plan, cheat sheets, tests and chat messages will be gone, and you’ll leave your teams. We can’t bring any of it back.</p>
              <label><span className="ui-label">Type “delete” to confirm</span><input className="ui-input" autoFocus value={typed} onChange={e => setTyped(e.target.value)} autoComplete="off" disabled={!!step} /></label>
              <p className="prof-hint">Google will ask you to sign in once more, to make sure it’s you.</p>
            </>
          )}
        </Dialog>
      )}
    </section>
  );
}
