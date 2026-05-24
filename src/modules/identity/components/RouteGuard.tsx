"use client";
import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuthStore } from "../store/authStore";
import { Loader2 } from "lucide-react";

interface Props {
  role?: string;
  children: ReactNode;
}
export function RouteGuard({ role, children }: Props) {
  const router = useRouter();
  const { user, ready, hasRole } = useAuthStore();
  useEffect(() => {
    if (!ready) return;
    if (!user) router.replace("/login");
    else if (role && !hasRole(role)) router.replace("/");
  }, [ready, user, role, hasRole, router]);

  if (!ready || !user) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="size-8 animate-spin text-[var(--color-primary)]" />
      </div>
    );
  }
  if (role && !hasRole(role)) return null;
  return <>{children}</>;
}
