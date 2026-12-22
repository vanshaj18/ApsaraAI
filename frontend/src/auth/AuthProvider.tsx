import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { readSession, type Session } from "./session";

type AuthStatus = "loading" | "authenticated" | "anonymous";

type AuthContextValue = {
  status: AuthStatus;
  session: Session | null;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [session, setSession] = useState<Session | null>(null);

  const refresh = async () => {
    const next = await readSession();
    setSession(next);
    setStatus(next ? "authenticated" : "anonymous");
  };

  useEffect(() => {
    void refresh();
  }, []);

  const value = useMemo(() => ({ status, session, refresh }), [status, session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return value;
}
