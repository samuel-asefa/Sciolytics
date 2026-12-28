import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

/**
 * Google sign-in with popup handling. Firebase reports a closed popup about
 * 8 seconds late, so the button is released as soon as focus returns to the
 * page; attemptRef ignores results from attempts the user has moved on from.
 */
export function useGoogleSignIn(from?: string) {
  const { signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState('');
  const attemptRef = useRef(0);

  const signIn = async () => {
    const attempt = ++attemptRef.current;
    setError('');
    setSigningIn(true);
    let focusTimer: ReturnType<typeof setTimeout> | undefined;
    const release = () => {
      clearTimeout(focusTimer);
      focusTimer = setTimeout(() => { if (attemptRef.current === attempt) setSigningIn(false); }, 600);
    };
    const onVisible = () => { if (document.visibilityState === 'visible') release(); };
    window.addEventListener('focus', release);
    document.addEventListener('visibilitychange', onVisible);
    try {
      await signInWithGoogle();
      if (attemptRef.current === attempt) navigate(from && from !== '/login' ? from : '/dashboard', { replace: true });
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (attemptRef.current === attempt && code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        setError((err as Error)?.message || 'Failed to sign in with Google');
      }
    } finally {
      window.removeEventListener('focus', release);
      document.removeEventListener('visibilitychange', onVisible);
      clearTimeout(focusTimer);
      if (attemptRef.current === attempt) setSigningIn(false);
    }
  };

  return { signIn, signingIn, error };
}
