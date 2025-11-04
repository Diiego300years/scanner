import {
  createContext,
  useContext,
  type PropsWithChildren,
  useState,
  useEffect,
} from "react";
import { useStorageState } from "@/src/hooks/useStorageState";

interface AuthContextType {
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  session: string | null;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useSession(): AuthContextType {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useSession must be wrapped in a <SessionProvider />");
  }
  return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [[isLoading, session], setSession] = useStorageState("session");

  return (
    <AuthContext.Provider
      value={{
        signIn: async (email: string, password: string) => {
          if (email === "test@test.com" && password === "test123") {
            setSession("real-token-" + Date.now());
          } else {
            throw new Error("Nieprawidłowe dane logowania");
          }
        },
        signOut: async () => {
          setSession(null);
        },
        session,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
