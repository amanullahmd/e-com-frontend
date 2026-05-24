"use client";
import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { authApi } from "../api/authApi";
import { tokenStore } from "../../../shared/api/http";

/** Loads the current user on first mount if a refresh token is present. */
export function AuthHydrator() {
  const setUser = useAuthStore((s) => s.setUser);
  const setReady = useAuthStore((s) => s.setReady);
  useEffect(() => {
    const run = async () => {
      if (!tokenStore.get() && !tokenStore.getRefresh()) {
        setReady(true);
        return;
      }
      try {
        const me = await authApi.me();
        setUser(me);
      } catch {
        tokenStore.clear();
      } finally {
        setReady(true);
      }
    };
    run();
  }, [setUser, setReady]);
  return null;
}
