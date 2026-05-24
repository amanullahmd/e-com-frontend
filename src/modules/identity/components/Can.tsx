"use client";
import type { ReactNode } from "react";
import { useAuthStore } from "../store/authStore";

interface Props {
  permission?: string;
  role?: string;
  fallback?: ReactNode;
  children: ReactNode;
}
export function Can({ permission, role, fallback = null, children }: Props) {
  const hasPermission = useAuthStore((s) => s.hasPermission);
  const hasRole = useAuthStore((s) => s.hasRole);
  const ok = (permission ? hasPermission(permission) : true) && (role ? hasRole(role) : true);
  return <>{ok ? children : fallback}</>;
}
