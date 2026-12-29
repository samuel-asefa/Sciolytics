import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Bunsen from './Bunsen';
import { useToast } from './Toast';
import { useAuth } from '../contexts/AuthContext';
import { agreeToTerms, needsTerms } from '../lib/terms';

const MONTHS = Array.from({ length: 12 }, (_, i) => new Date(2000, i, 1).toLocaleString(undefined, { month: 'long' }));
/** Kept until the tab closes, so going back doesn't offer the question again. */
const ASKED = 'sciolytics:asked';
const rememberAsked = () => { try { sessionStorage.setItem(ASKED, '1'); } catch { /* storage unavailable */ } };

/** Youngest whole age someone born in this month can be today. */
function ageFrom(month: number, year: number, now = new Date()): number {
  return now.getFullYear() - year - (now.getMonth() > month ? 0 : 1);
}

/**
 * Asked once per account, before anything else: age, then the terms. The birth date never leaves
 * the page. The policies themselves open without it, so people can read what they agree to.
 */
export default function WelcomeGate({ uid }: { uid: string }) {
  const { currentUser, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [step, setStep] = useState<'hidden' | 'ask' | 'young' | 'closing'>('hidden');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const box = useRef<HTMLFormElement>(null);

  useEffect(() => {
    let off = false;
    // Offline or a failed read: don't lock anyone out, ask next time
    needsTerms(uid).then(need => {
      if (off || !need) return;
      let young = false;
      try { young = sessionStorage.getItem(ASKED) === '1'; } catch { /* storage unavailable */ }
      setStep(young ? 'young' : 'ask');
    }, console.error);
    return () => { off = true; };
  }, [uid]);

  const open = step !== 'hidden';
  useEffect(() => {
    if (!open) return;
    box.current?.querySelector<HTMLElement>('select, button')?.focus();
    document.documentElement.classList.add('gate-open');
    const keep = (e: FocusEvent) => { if (box.current && !box.current.contains(e.target as Node)) box.current.querySelector<HTMLElement>('select, button')?.focus(); };
    document.addEventListener('focusin', keep);
    return () => { document.removeEventListener('focusin', keep); document.documentElement.classList.remove('gate-open'); };
  }, [open, step]);

  if (!open || !currentUser) return null;
  const thisYear = new Date().getFullYear();

  const next = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!month || !year || !agreed || busy) return;
    if (ageFrom(Number(month), Number(year)) < 13) {
      rememberAsked();
      setStep('young');
      return;
    }
    setBusy(true);
    try { await agreeToTerms(uid); setStep('hidden'); } catch { toast('That didn’t save. Check your connection and try again.', 'error'); } finally { setBusy(false); }
  };

  const close = async () => {
    setStep('closing');
    navigate('/wiki', { replace: true });
    try {
      const { accountService } = await import('../services/accountService');
      await accountService.deleteAccount(currentUser, { confirm: false, handOver: true });
      rememberAsked();
    } catch (err) {
      console.error(err);
      toast('We couldn’t finish deleting the account. Email us and we’ll do it.', 'error');
      setStep('young');
    }
  };

  return (
    <div className="ui-modal-backdrop gate">
      <form ref={box} className="ui-modal dlg" role="dialog" aria-modal="true" aria-labelledby="gate-title" onSubmit={next}>
        {step === 'ask' ? (
          <>
            <header className="gate-head"><Bunsen size={78} mood="cheer" /><h2 id="gate-title">Before you start</h2><p>Two quick things and you’re in.</p></header>
            <div className="dlg-body">
              <fieldset className="gate-born">
                <legend className="ui-label">When were you born?</legend>
                <select className="ui-input" value={month} onChange={e => setMonth(e.target.value)} aria-label="Birth month" required><option value="">Month</option>{MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}</select>
                <select className="ui-input" value={year} onChange={e => setYear(e.target.value)} aria-label="Birth year" required><option value="">Year</option>{Array.from({ length: 100 }, (_, i) => thisYear - i).map(y => <option key={y}>{y}</option>)}</select>
                <p>We don’t save this.</p>
              </fieldset>
              <label className="gate-agree"><input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
                <span>I agree to the <Link to="/terms" target="_blank">Terms of Service</Link> and <Link to="/guidelines" target="_blank">Community Guidelines</Link>, and I’ve read the <Link to="/privacy" target="_blank">Privacy Policy</Link>.</span>
              </label>
            </div>
            <footer className="dlg-foot">
              <button type="button" className="ui-btn ui-btn-ghost" onClick={() => void logout()}>Sign out</button>
              <button className="ui-btn ui-btn-ink" disabled={!month || !year || !agreed || busy}>{busy ? 'Saving…' : 'Continue'}</button>
            </footer>
          </>
        ) : (
          <>
            <header className="gate-head"><Bunsen size={78} mood="think" /><h2 id="gate-title">You can study here without an account</h2>
              <p>Sciolytics can’t keep an account for you yet. Every event guide and all the 2027 rules are open without one. We’ll delete this account and anything saved in it.</p>
              <p>If this is a mistake, sign out and <Link to="/contact">write to us</Link>.</p></header>
            <footer className="dlg-foot"><button type="button" className="ui-btn ui-btn-ghost" onClick={() => void logout()} disabled={step === 'closing'}>Sign out</button><button type="button" className="ui-btn ui-btn-ink" onClick={close} disabled={step === 'closing'}>{step === 'closing' ? 'Deleting…' : 'Delete it and keep reading'}</button></footer>
          </>
        )}
      </form>
    </div>
  );
}
