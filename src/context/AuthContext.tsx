"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase/config";
import type { UserProfile } from "@/types/task";

interface AuthContextValue {
  user: UserProfile | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(
    () =>
      onAuthStateChanged(getFirebaseAuth(), (u) => {
        setUser(u && { uid: u.uid, displayName: u.displayName, email: u.email, photoURL: u.photoURL });
        setLoading(false);
      }),
    [],
  );

  const login = async () => {
    await signInWithPopup(getFirebaseAuth(), new GoogleAuthProvider());
  };
  const logout = () => signOut(getFirebaseAuth());

  return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth s'ha d'utilitzar dins d'un AuthProvider");
  return ctx;
}
