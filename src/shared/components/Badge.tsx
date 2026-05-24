import type { HTMLAttributes } from "react";
import { cn } from "../utils/cn";

export type BadgeTone = "neutral" | "primary" | "success" | "warning" | "danger";
interface Props extends HTMLAttributes<HTMLSpanElement> { tone?: BadgeTone; }

const TONE: Record<BadgeTone, string> = {
  neutral: "bg-[var(--color-bg-muted)] text-[var(--color-fg-muted)]",
  primary: "bg-[var(--color-primary)]/15 text-[var(--color-primary)]",
  success: "bg-[var(--color-success)]/15 text-[var(--color-success)]",
  warning: "bg-[var(--color-warning)]/20 text-[var(--color-warning)]",
  danger:  "bg-[var(--color-danger)]/15 text-[var(--color-danger)]",
};

export function Badge({ tone = "neutral", className, ...rest }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
        TONE[tone], className
      )}
      {...rest}
    />
  );
}
