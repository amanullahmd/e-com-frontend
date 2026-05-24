import axios, { AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from "axios";
import type { ApiError } from "../types/api";

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
const TOKEN_KEY = "ecom_access_token";
const REFRESH_KEY = "ecom_refresh_token";

export const tokenStore = {
  get: () => (typeof window === "undefined" ? null : sessionStorage.getItem(TOKEN_KEY)),
  set: (t: string | null) => {
    if (typeof window === "undefined") return;
    if (t) sessionStorage.setItem(TOKEN_KEY, t);
    else sessionStorage.removeItem(TOKEN_KEY);
  },
  getRefresh: () => (typeof window === "undefined" ? null : localStorage.getItem(REFRESH_KEY)),
  setRefresh: (t: string | null) => {
    if (typeof window === "undefined") return;
    if (t) localStorage.setItem(REFRESH_KEY, t);
    else localStorage.removeItem(REFRESH_KEY);
  },
  clear: () => {
    tokenStore.set(null);
    tokenStore.setRefresh(null);
  },
};

export const http: AxiosInstance = axios.create({
  baseURL: `${BASE}/api`,
  headers: { "Content-Type": "application/json" },
});

http.interceptors.request.use((cfg: InternalAxiosRequestConfig) => {
  const t = tokenStore.get();
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

let refreshing: Promise<string | null> | null = null;
async function tryRefresh(): Promise<string | null> {
  const rt = tokenStore.getRefresh();
  if (!rt) return null;
  try {
    const res = await axios.post(`${BASE}/api/auth/refresh`, { refreshToken: rt });
    const newAccess = res.data?.data?.accessToken as string | undefined;
    const newRefresh = res.data?.data?.refreshToken as string | undefined;
    if (newAccess) tokenStore.set(newAccess);
    if (newRefresh) tokenStore.setRefresh(newRefresh);
    return newAccess ?? null;
  } catch {
    tokenStore.clear();
    return null;
  }
}

http.interceptors.response.use(
  (r) => r,
  async (err: AxiosError<ApiError>) => {
    const original = err.config as InternalAxiosRequestConfig & { _retried?: boolean };
    if (err.response?.status === 401 && original && !original._retried && !original.url?.includes("/auth/")) {
      original._retried = true;
      refreshing ??= tryRefresh().finally(() => { refreshing = null; });
      const newToken = await refreshing;
      if (newToken) {
        original.headers.Authorization = `Bearer ${newToken}`;
        return http(original);
      }
    }
    return Promise.reject(err);
  }
);

export function parseError(e: unknown): ApiError {
  if (axios.isAxiosError<ApiError>(e)) {
    const d = e.response?.data;
    if (d) return { ...d, status: d.status ?? e.response?.status ?? 0 };
    return { status: e.response?.status ?? 0, message: e.message };
  }
  return { status: 0, message: (e as Error)?.message ?? "Unknown error" };
}
