"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  apiFetch,
  clearToken,
  getToken,
  registerUnauthorizedHandler,
  setToken,
} from "@/lib/api";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
    phone?: string;
  nativeLang: string;
  learningLang: string;
}

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone?: string;
  nativeLang: string;
  learningLang: string;
}

interface AuthContextValue {
  user: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<boolean>; // returns true if signed in immediately
  refreshUser: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    const token = getToken();
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const data = await apiFetch<UserProfile>("/api/user/profile");
      setUser(data);
    } catch {
      clearToken();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const data = await apiFetch<{ access_token: string }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setToken(data.access_token);
      await refreshUser();
    },
    [refreshUser]
  );

  const register = useCallback(
    async (payload: RegisterPayload) => {
      const data = await apiFetch<{ access_token: string | null }>(
        "/api/auth/register",
        {
          method: "POST",
          body: JSON.stringify(payload),
        }
      );

      if (data.access_token) {
        setToken(data.access_token);
        await refreshUser();
        return true;
      }

      return false;
    },
    [refreshUser]
  );

  useEffect(() => {
    registerUnauthorizedHandler(() => {
      setUser(null);
      if (pathname !== "/auth/login" && pathname !== "/auth/register") {
        router.push("/auth/login");
      }
    });
  }, [pathname, router]);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, refreshUser, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
}