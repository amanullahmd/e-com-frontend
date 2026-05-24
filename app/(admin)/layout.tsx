"use client";
import { LayoutDashboard, Users, ShieldCheck, Building2, BarChart3, Package } from "lucide-react";
import { DashboardShell } from "../../src/shared/components/DashboardShell";
import { RouteGuard } from "../../src/modules/identity/components/RouteGuard";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/suppliers", label: "Suppliers", icon: ShieldCheck },
  { href: "/admin/companies", label: "Companies", icon: Building2 },
  { href: "/admin/catalog", label: "Catalog", icon: Package },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteGuard role="ADMIN">
      <DashboardShell title="Admin" nav={NAV} basePath="/admin">{children}</DashboardShell>
    </RouteGuard>
  );
}
