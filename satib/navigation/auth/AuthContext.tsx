import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

type AuthContextValue = {
  isSignedIn: boolean;
  isAuthResolved: boolean;
  signIn: () => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: React.PropsWithChildren) {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isAuthResolved, setIsAuthResolved] = useState(false);

  const signIn = useCallback(() => {
    setIsSignedIn(true);
    setIsAuthResolved(true);
  }, []);
  const signOut = useCallback(() => {
    setIsSignedIn(false);
    setIsAuthResolved(true);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      isSignedIn,
      isAuthResolved,
      signIn,
      signOut,
    }),
    [isSignedIn, isAuthResolved, signIn, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider />');
  return ctx;
}
