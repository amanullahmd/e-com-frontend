"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "../store/themeStore";
import { cn } from "../utils/cn";

interface Props { className?: string; }

export function ThemeToggle({ className }: Props) {
  const { theme, toggle, setTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // After mount, ensure the DOM attr matches the store (also handles SSR -> CSR hydration).
    setMounted(true);
    setTheme(theme);
  }, [theme, setTheme]);

  const baseCls = cn(
    "relative inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--color-fg-muted)]",
    "hover:bg-[var(--color-bg-muted)] hover:text-[var(--color-fg)] transition",
    className
  );

  // During SSR + first hydration tick, render a neutral placeholder so server and client
  // markup match (avoids hydration mismatch when theme differs from default).
  if (!mounted) {
    return <span aria-hidden className={baseCls} />;
  }

  const isDark = theme === "dark";
  return (
    <button
      onClick={toggle}
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={baseCls}
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}
