"use client";
import { ClipboardList, LayoutDashboard, Package, Warehouse } from "lucide-react";
import { DashboardShell } from "../../src/shared/components/DashboardShell";
import { RouteGuard } from "../../src/modules/identity/components/RouteGuard";

const NAV = [
  { href: "/supplier", label: "Overview", icon: LayoutDashboard },
  { href: "/supplier/fulfillment", label: "Fulfillment", icon: ClipboardList },
  { href: "/supplier/products", label: "Products", icon: Package },
  { href: "/supplier/inventory", label: "Inventory", icon: Warehouse },
];

export default function SupplierLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteGuard role="SUPPLIER">
      <DashboardShell title="Supplier" nav={NAV} basePath="/supplier">{children}</DashboardShell>
    </RouteGuard>
  );
}
