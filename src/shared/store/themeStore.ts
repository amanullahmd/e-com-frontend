"use client";
import { create } from "zustand";

export type Theme = "light" | "dark";

interface ThemeState {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggle: () => void;
}

function readInitial(): Theme {
  if (typeof window === "undefined") return "light";
  const saved = localStorage.getItem("ecom_theme");
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyToDom(t: Theme) {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", t);
  }
  if (typeof localStorage !== "undefined") {
    localStorage.setItem("ecom_theme", t);
  }
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: typeof window === "undefined" ? "light" : readInitial(),
  setTheme: (theme) => { applyToDom(theme); set({ theme }); },
  toggle: () => {
    const next = get().theme === "dark" ? "light" : "dark";
    applyToDom(next);
    set({ theme: next });
  },
}));
