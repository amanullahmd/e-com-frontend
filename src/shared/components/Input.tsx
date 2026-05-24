"use client";
import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "../utils/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, className, id, ...rest }, ref
) {
  const inputId = id ?? rest.name;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-[var(--color-fg)]">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        className={cn(
          "h-10 rounded-md border border-[var(--color-border)] bg-[var(--color-card)] px-3 text-sm",
          "placeholder:text-[var(--color-fg-muted)] transition-colors",
          "focus:border-[var(--color-primary)] focus:outline-none",
          error && "border-[var(--color-danger)]",
          className
        )}
        {...rest}
      />
      {error ? (
        <p className="text-xs text-[var(--color-danger)]">{error}</p>
      ) : hint ? (
        <p className="text-xs text-[var(--color-fg-muted)]">{hint}</p>
      ) : null}
    </div>
  );
});

interface TAProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}
export const Textarea = forwardRef<HTMLTextAreaElement, TAProps>(function Textarea(
  { label, error, className, id, ...rest }, ref
) {
  const inputId = id ?? rest.name;
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={inputId} className="text-sm font-medium">{label}</label>}
      <textarea
        ref={ref}
        id={inputId}
        className={cn(
          "min-h-[88px] rounded-md border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-2 text-sm",
          "focus:border-[var(--color-primary)] focus:outline-none",
          error && "border-[var(--color-danger)]",
          className
        )}
        {...rest}
      />
      {error && <p className="text-xs text-[var(--color-danger)]">{error}</p>}
    </div>
  );
});
