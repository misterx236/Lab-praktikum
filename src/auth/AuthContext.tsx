import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import {
  AuthCredentials,
  AuthError,
  AuthUser,
  getCurrentUser,
  signIn as apiSignIn,
} from '../api/auth';
import { readToken, removeToken, saveToken } from './authStorage';

export interface AuthContextValue {
  user: AuthUser | null;
  accessToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (credentials: AuthCredentials) => Promise<void>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const qc = useQueryClient();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const token = await readToken();
        if (!token) return;
        const me = await getCurrentUser(token);
        setAccessToken(token);
        setUser(me);
      } catch (e) {
        if (e instanceof AuthError && e.status === 401) {
          await removeToken();
        }
        setAccessToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const signIn = useCallback(async (credentials: AuthCredentials) => {
    const response = await apiSignIn(credentials);
    await saveToken(response.accessToken);
    setAccessToken(response.accessToken);
    setUser(response.user);
  }, []);

  const signOut = useCallback(async () => {
    await removeToken();
    setAccessToken(null);
    setUser(null);
    qc.clear();
  }, [qc]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      accessToken,
      isLoading,
      isAuthenticated: !!accessToken && !!user,
      signIn,
      signOut,
    }),
    [user, accessToken, isLoading, signIn, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}