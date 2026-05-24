"use client";
import { create } from "zustand";
import type { UserResponse } from "../types";

interface AuthState {
  user: UserResponse | null;
  ready: boolean; // hydration finished
  setUser: (u: UserResponse | null) => void;
  setReady: (v: boolean) => void;
  hasRole: (r: string) => boolean;
  hasPermission: (p: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  ready: false,
  setUser: (user) => set({ user }),
  setReady: (ready) => set({ ready }),
  hasRole: (r) => !!get().user?.roles.includes(r),
  hasPermission: (p) =>
    !!get().user?.permissions.includes(p) || !!get().user?.permissions.includes("admin:full"),
  logout: () => set({ user: null }),
}));
