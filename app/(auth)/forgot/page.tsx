"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "../../../src/shared/components/Button";
import { Input } from "../../../src/shared/components/Input";
import { authApi } from "../../../src/modules/identity/api/authApi";
import { parseError } from "../../../src/shared/api/http";
import Link from "next/link";

export default function ForgotPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authApi.forgot(email);
      setSent(true);
      toast.success("If that email exists, a reset link has been sent.");
    } catch (e) {
      toast.error(parseError(e).message ?? "Could not send reset email");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Reset password</h1>
      <p className="text-[var(--color-fg-muted)] mb-8">Enter your email and we&apos;ll send you a reset link.</p>
      {sent ? (
        <div className="rounded-md bg-[var(--color-success)]/10 p-4 text-sm">Check your inbox for a reset email.</div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-4">
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Button type="submit" size="lg" loading={loading}>Send reset link</Button>
        </form>
      )}
      <p className="text-sm text-center text-[var(--color-fg-muted)] mt-6">
        <Link href="/login" className="text-[var(--color-primary)] hover:underline">Back to sign in</Link>
      </p>
    </div>
  );
}
