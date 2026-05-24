"use client";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  Activity, ArrowRight, Building2, Check, DollarSign, Package, ShieldCheck, ShoppingBag, Users, X,
} from "lucide-react";
import { adminApi, analyticsApi } from "../../../src/modules/admin/api/adminApi";
import { catalogApi } from "../../../src/modules/catalog/api/catalogApi";
import { parseError } from "../../../src/shared/api/http";
import { Card, CardBody } from "../../../src/shared/components/Card";
import { Skeleton } from "../../../src/shared/components/Skeleton";
import { Button } from "../../../src/shared/components/Button";
import { Badge } from "../../../src/shared/components/Badge";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { fmtDate, fmtMoney } from "../../../src/shared/utils/format";

export default function AdminHome() {
  const qc = useQueryClient();
  const dash = useQuery({ queryKey: ["analytics", "dashboard"], queryFn: () => analyticsApi.dashboard() });
  const products = useQuery({ queryKey: ["catalog", "products", "all"], queryFn: () => catalogApi.listProducts({ size: 1 }) });
  const pendingCompanies = useQuery({ queryKey: ["admin", "companies-pending"], queryFn: () => adminApi.pendingCompanies() });

  const approveCompany = useMutation({
    mutationFn: adminApi.approveCompany,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "companies-pending"] });
      qc.invalidateQueries({ queryKey: ["analytics", "dashboard"] });
      toast.success("Company approved");
    },
    onError: (e) => toast.error(parseError(e).message ?? "Failed"),
  });
  const rejectCompany = useMutation({
    mutationFn: adminApi.rejectCompany,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "companies-pending"] });
      toast.success("Company rejected");
    },
    onError: (e) => toast.error(parseError(e).message ?? "Failed"),
  });

  const stats = [
    { label: "Total users",        v: dash.data?.totalUsers ?? "—",                          icon: Users,        href: "/admin/users" },
    { label: "Active products",    v: products.data?.totalElements ?? "—",                   icon: Package,      href: "/admin/catalog" },
    { label: "Total orders",       v: dash.data?.totalOrders ?? "—",                         icon: ShoppingBag,  href: null },
    { label: "Revenue today",      v: dash.data ? fmtMoney(dash.data.revenueToday) : "—",    icon: DollarSign,   href: null },
    { label: "Pending suppliers",  v: dash.data?.pendingSuppliers ?? "—",                    icon: ShieldCheck,  href: "/admin/suppliers" },
    { label: "Pending companies",  v: dash.data?.pendingCompanies ?? "—",                    icon: Building2,    href: "/admin/companies" },
  ];

  const chartData = dash.data?.ordersByStatus ?? [];
  const pendingItems = pendingCompanies.data ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Platform overview</h1>
        <p className="text-[var(--color-fg-muted)] mt-1">Live metrics across the marketplace.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {stats.map((s) => {
          const inner = (
            <CardBody>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[var(--color-fg-muted)] uppercase tracking-wide">{s.label}</span>
                <span className="size-9 rounded-lg bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center">
                  <s.icon className="size-4" />
                </span>
              </div>
              <div className="text-3xl font-bold tracking-tight">{dash.isLoading ? "…" : s.v}</div>
            </CardBody>
          );
          return s.href ? (
            <Link key={s.label} href={s.href} className="group">
              <Card className="group-hover:border-[var(--color-primary)] group-hover:shadow-[var(--shadow-lift)] transition">{inner}</Card>
            </Link>
          ) : (
            <Card key={s.label}>{inner}</Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-4">
        <Card>
          <CardBody>
            <div className="flex items-center gap-2 mb-4">
              <Activity className="size-4 text-[var(--color-primary)]" />
              <h2 className="text-lg font-semibold">Orders by status</h2>
            </div>
            {dash.isLoading ? <Skeleton className="h-64" /> :
             chartData.length === 0 ? (
               <p className="text-sm text-[var(--color-fg-muted)] py-12 text-center">No orders yet.</p>
             ) : (
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="status" tick={{ fontSize: 12, fill: "var(--color-fg-muted)" }} stroke="var(--color-border)" />
                    <YAxis tick={{ fontSize: 12, fill: "var(--color-fg-muted)" }} stroke="var(--color-border)" allowDecimals={false} />
                    <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8, color: "var(--color-fg)" }} />
                    <Bar dataKey="count" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Building2 className="size-4 text-[var(--color-primary)]" /> Pending approvals
              </h2>
              <Link href="/admin/companies" className="text-sm text-[var(--color-primary)] hover:underline inline-flex items-center gap-1">
                View all <ArrowRight className="size-3" />
              </Link>
            </div>
            {pendingCompanies.isLoading ? <Skeleton className="h-32" /> :
             pendingItems.length === 0 ? (
               <p className="text-sm text-[var(--color-fg-muted)] py-8 text-center">All caught up ✨</p>
             ) : (
              <div className="divide-y divide-[var(--color-border)]">
                {pendingItems.slice(0, 4).map((c: any) => (
                  <div key={c.id} className="py-3 flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{c.name ?? c.companyName ?? "Unnamed"}</div>
                      <div className="text-xs text-[var(--color-fg-muted)]">Submitted {fmtDate(c.createdAt)}</div>
                    </div>
                    <Badge tone="warning">{c.status}</Badge>
                    <button onClick={() => rejectCompany.mutate(c.id)}
                            aria-label="Reject"
                            className="p-1.5 rounded-md text-[var(--color-fg-muted)] hover:text-[var(--color-danger)] hover:bg-[var(--color-danger-soft)]">
                      <X className="size-4" />
                    </button>
                    <Button size="sm" onClick={() => approveCompany.mutate(c.id)}>
                      <Check className="size-3.5" /> Approve
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
