"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RouteGuard } from "../../../../src/modules/identity/components/RouteGuard";
import { AppearanceCard } from "../../../../src/shared/components/AppearanceCard";
import { PasswordForm } from "../../../../src/modules/identity/components/PasswordForm";

export default function CustomerSettingsPage() {
  return (
    <RouteGuard>
      <div className="max-w-3xl mx-auto px-6 py-10 space-y-6">
        <Link href="/account" className="text-sm text-[var(--color-primary)] hover:underline inline-flex items-center gap-1">
          <ArrowLeft className="size-4" /> Back to account
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-[var(--color-fg-muted)] mt-1">Appearance and security preferences.</p>
        </div>
        <AppearanceCard />
        <PasswordForm />
      </div>
    </RouteGuard>
  );
}
