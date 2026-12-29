import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import GoogleG from '../components/GoogleG';
import Logo from '../components/Logo';
import Scene from '../components/Scene';
import { useGoogleSignIn } from '../lib/useGoogleSignIn';
import './Login.css';

/** Split sign-in: form on the left, the valley at night on the right. */
export default function Login() {
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;
  const { signIn, signingIn, error } = useGoogleSignIn(from);

  useEffect(() => { document.title = 'Sign in · Sciolytics'; }, []);

  return (
    <main className="login">
      <div className="login-side">
        <Link to="/" className="login-back"><ArrowLeft size={16} /> Back to home</Link>
        <div className="login-form">
          <Link to="/" aria-label="Sciolytics home" className="login-logo"><Logo size={38} /></Link>
          <h1>Sign in to Sciolytics</h1>
          <p>One Google account for practice, your study plan and your team. New here? This makes your account too.</p>
          <button className="login-google" onClick={signIn} disabled={signingIn}>
            <GoogleG size={20} />{signingIn ? 'Waiting for Google…' : 'Continue with Google'}
          </button>
          {error && <p className="login-error" role="alert">{error}</p>}
          <p className="login-terms">For ages 13 and up. By continuing you agree to the <Link to="/terms">Terms</Link> and <Link to="/privacy">Privacy Policy</Link>.</p>
          <ul>
            <li><Check size={16} strokeWidth={2.5} /> Free, with no card and no trial</li>
            <li><Check size={16} strokeWidth={2.5} /> Your answers and notes stay in your account</li>
            <li><Check size={16} strokeWidth={2.5} /> The <Link to="/wiki">event wiki</Link> is open without signing in</li>
          </ul>
        </div>
        <span className="login-foot">Trouble signing in? <Link to="/contact">Contact us</Link></span>
      </div>
      <div className="login-art"><Scene variant="night" /></div>
    </main>
  );
}
