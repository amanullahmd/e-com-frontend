"use client";
import { Moon, Sun, Monitor } from "lucide-react";
import { useThemeStore } from "../store/themeStore";
import { Card, CardBody } from "./Card";
import { cn } from "../utils/cn";

export function AppearanceCard() {
  const { theme, setTheme } = useThemeStore();
  const options = [
    { v: "light", label: "Light", I: Sun },
    { v: "dark", label: "Dark", I: Moon },
  ] as const;
  return (
    <Card>
      <CardBody>
        <h2 className="text-lg font-semibold flex items-center gap-2 mb-1">
          <Monitor className="size-4 text-[var(--color-primary)]" /> Appearance
        </h2>
        <p className="text-sm text-[var(--color-fg-muted)] mb-4">Choose how the dashboard looks. Stored on this device.</p>
        <div className="grid grid-cols-2 gap-3 max-w-md">
          {options.map((o) => (
            <button
              key={o.v}
              type="button"
              onClick={() => setTheme(o.v)}
              className={cn(
                "flex items-center gap-3 rounded-lg border p-4 text-left transition",
                theme === o.v
                  ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)] ring-1 ring-[var(--color-primary)]"
                  : "border-[var(--color-border)] hover:bg-[var(--color-bg-muted)]"
              )}
            >
              <span className="size-10 rounded-md bg-[var(--color-bg-muted)] flex items-center justify-center">
                <o.I className="size-5 text-[var(--color-fg-muted)]" />
              </span>
              <div>
                <div className="font-medium">{o.label}</div>
                <div className="text-xs text-[var(--color-fg-muted)]">{theme === o.v ? "Active" : "Switch"}</div>
              </div>
            </button>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}
