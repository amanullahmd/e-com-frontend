"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../utils/cn";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  title?: string;
  description?: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}
const SZ = { sm: "max-w-sm", md: "max-w-md", lg: "max-w-2xl", xl: "max-w-4xl" };

export function Modal({ open, onOpenChange, title, description, children, size = "md" }: Props) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 animate-fade-in" />
        <Dialog.Content
          className={cn(
            "fixed left-1/2 top-1/2 z-50 w-[92vw] -translate-x-1/2 -translate-y-1/2",
            "rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-[var(--shadow-lift)]",
            "p-6 animate-fade-in",
            SZ[size]
          )}
        >
          <Dialog.Close className="absolute top-4 right-4 p-1.5 rounded-md hover:bg-[var(--color-bg-muted)]">
            <X className="size-4" />
          </Dialog.Close>
          {title && <Dialog.Title className="text-lg font-semibold mb-1">{title}</Dialog.Title>}
          {description && <Dialog.Description className="text-sm text-[var(--color-fg-muted)] mb-4">{description}</Dialog.Description>}
          <div>{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
