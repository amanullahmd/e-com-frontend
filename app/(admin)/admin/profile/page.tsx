"use client";
import { ProfileForm } from "../../../../src/modules/identity/components/ProfileForm";

export default function AdminProfilePage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-[var(--color-fg-muted)] mt-1">Your admin account details.</p>
      </div>
      <ProfileForm />
    </div>
  );
}
