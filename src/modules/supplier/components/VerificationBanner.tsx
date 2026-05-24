"use client";
import Link from "next/link";
import { AlertTriangle, Clock } from "lucide-react";
import { useMyCompanies } from "../../company/hooks/useCompany";

export function VerificationBanner() {
  const { data, isLoading } = useMyCompanies();
  if (isLoading) return null;

  const companies = data ?? [];
  const approved = companies.find((c) => c.approved);
  if (approved) return null;

  if (companies.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--color-warning)]/30 bg-[var(--color-warning-soft)] p-4 flex items-center gap-3">
        <AlertTriangle className="size-5 text-[var(--color-warning)] shrink-0" />
        <div className="flex-1">
          <div className="font-semibold text-sm">Verify your business to start selling</div>
          <p className="text-xs text-[var(--color-fg-muted)] mt-0.5">
            Submit your business details. An admin will review and approve your account, after which you can publish products.
          </p>
        </div>
        <Link
          href="/supplier/onboarding"
          className="text-sm font-medium px-3 py-1.5 rounded-md bg-[var(--color-warning)] text-white hover:opacity-90"
        >
          Start verification
        </Link>
      </div>
    );
  }

  const pending = companies[0];
  return (
    <div className="rounded-xl border border-[var(--color-primary)]/25 bg-[var(--color-primary-soft)] p-4 flex items-center gap-3">
      <Clock className="size-5 text-[var(--color-primary)] shrink-0" />
      <div className="flex-1">
        <div className="font-semibold text-sm">Awaiting admin approval</div>
        <p className="text-xs text-[var(--color-fg-muted)] mt-0.5">
          Your business <strong>{pending.name}</strong> is in the review queue. You can prepare products as <strong>DRAFT</strong> now and publish them once approved.
        </p>
      </div>
    </div>
  );
}

export function useIsApprovedSupplier(): { approved: boolean; loading: boolean } {
  const { data, isLoading } = useMyCompanies();
  if (isLoading) return { approved: false, loading: true };
  return { approved: (data ?? []).some((c) => c.approved), loading: false };
}
