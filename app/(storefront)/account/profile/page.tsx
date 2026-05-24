"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RouteGuard } from "../../../../src/modules/identity/components/RouteGuard";
import { ProfileForm } from "../../../../src/modules/identity/components/ProfileForm";

export default function CustomerProfilePage() {
  return (
    <RouteGuard>
      <div className="max-w-3xl mx-auto px-6 py-10 space-y-6">
        <Link href="/account" className="text-sm text-[var(--color-primary)] hover:underline inline-flex items-center gap-1">
          <ArrowLeft className="size-4" /> Back to account
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
          <p className="text-[var(--color-fg-muted)] mt-1">Manage your personal information.</p>
        </div>
        <ProfileForm />
      </div>
    </RouteGuard>
  );
}
