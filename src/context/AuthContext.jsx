import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../lib/firebase';

const AuthContext = createContext({ user: null, ready: false });

// Tracks the Firebase user. `ready` is false until Firebase has restored
// (or ruled out) a persisted session, mirroring auth.authStateReady().
export function AuthProvider({ children }) {
  const [state, setState] = useState({ user: auth.currentUser, ready: false });

  useEffect(
    () => onAuthStateChanged(auth, (user) => setState({ user, ready: true })),
    [],
  );

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
