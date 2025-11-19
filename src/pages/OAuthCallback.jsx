// src/pages/OAuthCallback.jsx
import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { authAPI } from '../services/api';

const OAuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const handleOAuthCallback = async () => {
      const token = searchParams.get('token');
      const userParam = searchParams.get('user');

      console.log('[OAuthCallback] url token:', token);
      console.log('[OAuthCallback] url userParam:', userParam);

      if (!token || !userParam) {
        console.error('[OAuthCallback] missing token or userParam');
        navigate('/login?error=oauth_failed', { replace: true });
        return;
      }

      try {
        // decode then parse user JSON safely
        const decoded = decodeURIComponent(userParam);
        const userData = JSON.parse(decoded);
        console.log('[OAuthCallback] parsed userData:', userData);

        // store token immediately
        localStorage.setItem('token', token);

        // Give axios interceptor a micro-tick to pick up token (rarely necessary,
        // but avoids race if axios attaches token from storage immediately below)
        await new Promise((r) => setTimeout(r, 10));

        // validate token by fetching authoritative user from backend
        try {
          const resp = await authAPI.getCurrentUser();
          // authAPI.getCurrentUser() returns the parsed JSON from backend
          // Example: { user_id: 2, name: "...", email: "...", provider: "github" }
          console.log('[OAuthCallback] /auth/user response:', resp);
          // use server-provided object (keeps frontend authoritative data in sync)
          login(resp, token);
          navigate('/dashboard', { replace: true });
          return;
        } catch (err) {
          // If validation failed, fall back to using userData from provider but still set login
          console.warn('[OAuthCallback] validation failed, falling back to provider userData', err);
          login(userData, token);
          navigate('/dashboard', { replace: true });
          return;
        }
      } catch (err) {
        console.error('[OAuthCallback] parse/login error:', err);
        navigate('/login?error=oauth_failed', { replace: true });
      }
    };

    handleOAuthCallback();
  }, [searchParams, navigate, login]);

  return (
    <div className="min-h-screen flex items-center justify-center gradient-bg">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto" />
        <p className="mt-4 text-gray-600 dark:text-gray-400">Completing login...</p>
      </div>
    </div>
  );
};

export default OAuthCallback;
