import { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export default function AuthCallbackPage() {
  const navigate = useNavigate();
  const { login, logout } = useAuth();
  const [searchParams] = useSearchParams();

  const pending = useRef<Promise<void> | null>(null);

  useEffect(() => {
    const token = searchParams.get('token');
    const error = searchParams.get('error');
    if (!token || error) {
      const reason = error === 'server_error' ? 'server_error' : 'auth_failed';
      navigate('/login?error=' + reason, { replace: true });
      return;
    }

    // Remove the callback query immediately and share one check across effect replays.
    window.history.replaceState(window.history.state, '', window.location.pathname);
    pending.current ??= login(token);
    let active = true;
    pending.current.then(
      () => {
        if (active) navigate('/app', { replace: true });
      },
      () => {
        if (!active) return;
        logout();
        navigate('/login?error=auth_failed', { replace: true });
      },
    );
    return () => { active = false; };
  }, [searchParams, login, logout, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950">
      <div className="text-center">
        <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
        <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">
          Completing sign in...
        </p>
      </div>
    </div>
  );
}
