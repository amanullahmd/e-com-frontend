"use client";
import { create } from "zustand";

interface UIState {
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  toggleSidebar: () => void;
}

const KEY = "ecom_sidebar_collapsed";

const readInitial = (): boolean => {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(KEY) === "1";
};

export const useUIStore = create<UIState>((set, get) => ({
  sidebarCollapsed: typeof window === "undefined" ? false : readInitial(),
  setSidebarCollapsed: (v) => {
    if (typeof localStorage !== "undefined") localStorage.setItem(KEY, v ? "1" : "0");
    set({ sidebarCollapsed: v });
  },
  toggleSidebar: () => get().setSidebarCollapsed(!get().sidebarCollapsed),
}));
