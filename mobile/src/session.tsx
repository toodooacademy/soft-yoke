import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import * as SecureStore from "expo-secure-store";
import { setApiToken } from "@/src/api";

const key = "easy-yoke-token";

type SessionValue = {
  ready: boolean;
  token: string | null;
  signIn: (token: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    SecureStore.getItemAsync(key)
      .then((stored) => {
        setToken(stored);
        setApiToken(stored);
      })
      .finally(() => setReady(true));
  }, []);

  const value = useMemo<SessionValue>(
    () => ({
      ready,
      token,
      async signIn(next) {
        await SecureStore.setItemAsync(key, next);
        setApiToken(next);
        setToken(next);
      },
      async signOut() {
        await SecureStore.deleteItemAsync(key);
        setApiToken(null);
        setToken(null);
      },
    }),
    [ready, token],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const value = useContext(SessionContext);
  if (!value) throw new Error("Session is missing.");
  return value;
}
