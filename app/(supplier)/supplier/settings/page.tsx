"use client";
import { AppearanceCard } from "../../../../src/shared/components/AppearanceCard";
import { PasswordForm } from "../../../../src/modules/identity/components/PasswordForm";

export default function SupplierSettingsPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-[var(--color-fg-muted)] mt-1">Appearance and security preferences.</p>
      </div>
      <AppearanceCard />
      <PasswordForm />
    </div>
  );
}
