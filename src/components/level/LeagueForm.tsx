import { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { firestoreService } from '../../services/firestoreService';
import { guessName, NAME_MAX, nameProblem, SCHOOL_MAX, schoolProblem, shortName, shownName, tidy } from '../../lib/level/names';
import { joinLeague, type LevelView } from '../../lib/level/store';
import { SUPPORT_EMAIL } from '../../lib/site';
import Sticker from '../Sticker';
import { useToast } from '../Toast';
import BoardFace from './BoardFace';

/** Name and school for the public leagues, with the row everyone else will see */
export default function LeagueForm({ lv, league, onDone, onCancel }: { lv: LevelView; league: string; onDone: () => void; onCancel?: () => void }) {
  const { currentUser } = useAuth();
  const toast = useToast();
  const b = lv.me.board, uid = currentUser?.uid ?? '';
  const [name, setName] = useState(b?.name ?? guessName(currentUser?.displayName ?? ''));
  const [school, setSchool] = useState(b?.school ?? '');
  const [short, setShort] = useState(!!b?.short);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);

  // The first time, start from their profile
  const fresh = b?.name === undefined;
  useEffect(() => {
    if (!uid || !fresh) return;
    let gone = false;
    firestoreService.getProfile(uid).then(p => {
      if (gone) return;
      const known = guessName(p.fullName ?? '');
      if (known) setName(old => (old === guessName(currentUser?.displayName ?? '') ? known : old));
      if (p.school && !schoolProblem(p.school)) setSchool(old => old || tidy(p.school));
    }).catch(err => console.error('Could not read your profile:', err));
    return () => { gone = true; };
  }, [uid, fresh, currentUser?.displayName]);

  const wrongName = nameProblem(name), wrongSchool = schoolProblem(school);
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (wrongName || wrongSchool || busy) return;
    setBusy(true);
    try {
      if (await joinLeague({ name, school, short })) { onDone(); toast(onCancel ? 'Saved' : 'You’re in the league'); }
      else { setBusy(false); toast(`This account was taken off the leagues. Email ${SUPPORT_EMAIL} if that’s a mistake.`, 'error'); }
    }
    catch (err) { console.error('Could not join the league:', err); toast('That didn’t save. Check your connection and try again.', 'error'); setBusy(false); }
  };

  const typed = tidy(name), two = !wrongName && typed.includes(' ');
  return (
    <section className="lb-join lb-as">
      {!onCancel && <Sticker name="trophy" size={104} />}
      <form onSubmit={save} noValidate>
        <h2>{onCancel ? 'How you appear' : `Join the ${league} league`}</h2>
        <p>{b && fresh ? 'Leagues used made-up names before, so we took your old entry down. ' : ''}Everyone signed in to Sciolytics can see this board, so use your real name and school and get credit for the work.</p>
        <div className="lb-as-fields">
          <label><span className="ui-label">Your name</span>
            <input className="ui-input" value={name} onChange={e => setName(e.target.value)} maxLength={NAME_MAX} autoComplete="name" aria-invalid={tried && !!wrongName} aria-describedby="lb-as-name" />
            <span id="lb-as-name" className="lb-as-wrong" role="alert">{tried && wrongName}</span></label>
          <label><span className="ui-label">Your school</span>
            <input className="ui-input" value={school} onChange={e => setSchool(e.target.value)} maxLength={SCHOOL_MAX} placeholder="Leave blank to skip" autoComplete="organization" aria-invalid={tried && !!wrongSchool} aria-describedby="lb-as-school" />
            <span id="lb-as-school" className="lb-as-wrong" role="alert">{tried && wrongSchool}</span></label>
        </div>
        {two && <>
          <span className="ui-label">Show as</span>
          <div className="ui-segment lb-as-how" role="group" aria-label="How much of your name to show">
            <button type="button" className={short ? '' : 'is-active'} aria-pressed={!short} onClick={() => setShort(false)}>{typed}</button>
            <button type="button" className={short ? 'is-active' : ''} aria-pressed={short} onClick={() => setShort(true)}>{shortName(typed)}</button>
          </div>
        </>}
        <span className="ui-label">What everyone sees</span>
        <div className="lb-as-row">
          <BoardFace face={lv.me.face ?? 0} size={44} />
          <span className="lb-who"><b>{typed ? shownName({ name: typed, short }) : 'Your name'}</b><span>Level {lv.level.level}{tidy(school) && `, ${tidy(school)}`}</span></span>
          <span className="lb-xp ui-tnum"><b>{lv.league.xp.toLocaleString()}</b> XP</span>
        </div>
        <div className="lb-join-act">
          <button className="ui-btn ui-btn-ink ui-btn-lg" disabled={busy}>{onCancel ? 'Save' : 'Join the league'}</button>
          {onCancel && <button type="button" className="ui-btn ui-btn-ghost ui-btn-lg" onClick={onCancel}>Cancel</button>}
          <span>{onCancel ? 'Changes show up right away.' : 'You can change this or leave any time. Under 18? Check with a parent first.'}</span>
        </div>
      </form>
    </section>
  );
}
