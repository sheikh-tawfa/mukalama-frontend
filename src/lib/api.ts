const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const TOKEN_KEY = "mukalama_access_token";

type UnauthorizedHandler = () => void;
let onUnauthorized: UnauthorizedHandler | null = null;

export function registerUnauthorizedHandler(handler: UnauthorizedHandler) {
  onUnauthorized = handler;
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    // Only treat 401 as an expired session when calling protected routes
    const isAuthRoute = path.startsWith("/api/auth/");
    if (res.status === 401 && !isAuthRoute) {
      clearToken();
      onUnauthorized?.();
    }

    throw new Error(data?.error || `Request failed (${res.status})`);
  }

  return data as T;
}