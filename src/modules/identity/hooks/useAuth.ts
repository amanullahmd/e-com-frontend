"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authApi } from "../api/authApi";
import { useAuthStore } from "../store/authStore";
import { parseError, tokenStore } from "../../../shared/api/http";
import type { LoginRequest, RegisterRequest } from "../types";

export function useLogin() {
  const router = useRouter();
  const qc = useQueryClient();
  const setUser = useAuthStore((s) => s.setUser);
  return useMutation({
    mutationFn: (b: LoginRequest) => authApi.login(b),
    onSuccess: async (tokens) => {
      tokenStore.set(tokens.accessToken);
      tokenStore.setRefresh(tokens.refreshToken);
      const me = await authApi.me();
      setUser(me);
      qc.invalidateQueries();
      toast.success(`Welcome back, ${me.firstName}!`);
      if (me.roles.includes("ADMIN")) router.push("/admin");
      else if (me.roles.includes("SUPPLIER")) router.push("/supplier");
      else router.push("/");
    },
    onError: (e) => {
      const err = parseError(e);
      toast.error(err.message ?? err.detail ?? "Login failed");
    },
  });
}

export function useRegister() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);
  return useMutation({
    mutationFn: (b: RegisterRequest) => authApi.register(b),
    onSuccess: async (tokens) => {
      tokenStore.set(tokens.accessToken);
      tokenStore.setRefresh(tokens.refreshToken);
      const me = await authApi.me();
      setUser(me);
      toast.success("Account created!");
      router.push("/");
    },
    onError: (e) => toast.error(parseError(e).message ?? "Registration failed"),
  });
}

export function useLogout() {
  const router = useRouter();
  const qc = useQueryClient();
  const logout = useAuthStore((s) => s.logout);
  return () => {
    authApi.logout().catch(() => {});
    tokenStore.clear();
    logout();
    qc.clear();
    toast.success("Signed out");
    router.push("/");
  };
}

export const useUser = () => useAuthStore((s) => s.user);
export const useAuthReady = () => useAuthStore((s) => s.ready);
