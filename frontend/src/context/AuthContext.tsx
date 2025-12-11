import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { api, type SignupInput, type UpdateProfileInput, type User } from '@/lib/api';
import { queryClient } from '@/lib/queryClient';

type AuthContextValue = {
  user: User | null;
  token: string | null;
  isInitializing: boolean;
  login: (input: { email: string; password: string }) => Promise<void>;
  signup: (input: SignupInput) => Promise<void>;
  logout: () => void;
  updateProfile: (input: UpdateProfileInput) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const TOKEN_STORAGE_KEY = 'auth_token';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    typeof window === 'undefined' ? null : localStorage.getItem(TOKEN_STORAGE_KEY)
  );
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      if (!token) {
        setIsInitializing(false);
        return;
      }

      try {
        const me = await api.me(token);
        if (!cancelled) setUser(me);
      } catch {
        if (!cancelled) {
          setToken(null);
          localStorage.removeItem(TOKEN_STORAGE_KEY);
        }
      } finally {
        if (!cancelled) setIsInitializing(false);
      }
    }

    init();

    return () => {
      cancelled = true;
    };
  }, [token]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isInitializing,
      async login(input) {
        const res = await api.login(input);
        setToken(res.token);
        localStorage.setItem(TOKEN_STORAGE_KEY, res.token);
        setUser(res.user);
      },
      async signup(input) {
        const res = await api.signup(input);
        setToken(res.token);
        localStorage.setItem(TOKEN_STORAGE_KEY, res.token);
        setUser(res.user);
      },
      logout() {
        setToken(null);
        setUser(null);
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        queryClient.clear();
      },
      async updateProfile(input) {
        if (!token) throw new Error('Not authenticated');
        const next = await api.updateMe(token, input);
        setUser(next);
      }
    }),
    [isInitializing, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
