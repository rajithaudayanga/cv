"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";

import { getFirebaseClientServices } from "@/lib/firebase/client";
import { hasFirebaseClientConfig, isAllowedAdminEmail } from "@/lib/firebase/env";

interface AdminAuthContextValue {
  user: User | null;
  loading: boolean;
  isAllowed: boolean;
  signOutAdmin: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(hasFirebaseClientConfig);

  useEffect(() => {
    if (!hasFirebaseClientConfig) {
      return;
    }

    const { auth } = getFirebaseClientServices();
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = useMemo<AdminAuthContextValue>(
    () => ({
      user,
      loading,
      isAllowed: isAllowedAdminEmail(user?.email),
      signOutAdmin: async () => {
        if (!hasFirebaseClientConfig) {
          return;
        }

        const { auth } = getFirebaseClientServices();
        await signOut(auth);
      },
    }),
    [loading, user],
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);

  if (!context) {
    throw new Error("useAdminAuth must be used within AdminAuthProvider.");
  }

  return context;
}
