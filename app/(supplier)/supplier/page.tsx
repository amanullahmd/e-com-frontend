"use client";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2, ClipboardList, Package, ShoppingBag, TrendingUp, Truck } from "lucide-react";
import { supplierApi } from "../../../src/modules/supplier/api/supplierApi";
import { catalogApi } from "../../../src/modules/catalog/api/catalogApi";
import { useUser } from "../../../src/modules/identity/hooks/useAuth";
import { VerificationBanner } from "../../../src/modules/supplier/components/VerificationBanner";
import { Card, CardBody } from "../../../src/shared/components/Card";
import { Badge } from "../../../src/shared/components/Badge";
import { Skeleton } from "../../../src/shared/components/Skeleton";
import { fmtDateTime, fmtMoney } from "../../../src/shared/utils/format";

export default function SupplierHome() {
  const user = useUser();
  const tasks = useQuery({ enabled: !!user, queryKey: ["supplier", "tasks", "summary", user?.id], queryFn: () => supplierApi.listTasks(0, 50) });
  const products = useQuery({
    enabled: !!user,
    queryKey: ["supplier", "products", user?.id],
    queryFn: () => catalogApi.listProducts({ supplierCompanyId: user!.id, size: 100 }),
  });

  const taskList = tasks.data?.content ?? [];
  const counts = taskList.reduce<Record<string, number>>((acc, t) => {
    acc[t.status] = (acc[t.status] ?? 0) + 1; return acc;
  }, {});
  const productList = products.data?.content ?? [];
  const activeProducts = productList.filter((p) => p.status === "ACTIVE").length;
  const draftProducts = productList.filter((p) => p.status === "DRAFT").length;

  const stats = [
    { label: "Pending tasks",    value: counts.PENDING ?? 0,                                   icon: ClipboardList, tone: "warning" as const },
    { label: "In progress",      value: (counts.PACKED ?? 0) + (counts.SHIPPED ?? 0),          icon: Truck,         tone: "primary" as const },
    { label: "Delivered",        value: counts.DELIVERED ?? 0,                                 icon: CheckCircle2,  tone: "success" as const },
    { label: "Active products",  value: activeProducts,                                        icon: Package,       tone: "primary" as const },
    { label: "Draft products",   value: draftProducts,                                         icon: ClipboardList, tone: "neutral" as const },
    { label: "Total orders",     value: new Set(taskList.map((t) => t.orderId)).size,           icon: ShoppingBag,   tone: "primary" as const },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.firstName} 👋</h1>
        <p className="text-[var(--color-fg-muted)] mt-1">Here&apos;s the latest on your store.</p>
      </div>

      <VerificationBanner />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="hover:shadow-[var(--shadow-lift)] transition-shadow">
            <CardBody>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[var(--color-fg-muted)] uppercase tracking-wide">{s.label}</span>
                <span className="size-9 rounded-lg bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center">
                  <s.icon className="size-4" />
                </span>
              </div>
              <div className="text-3xl font-bold tracking-tight">{tasks.isLoading ? "…" : s.value}</div>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-4">
        <Card>
          <CardBody>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Recent fulfillment tasks</h2>
              <Link href="/supplier/fulfillment" className="text-sm text-[var(--color-primary)] hover:underline inline-flex items-center gap-1">
                View all <ArrowRight className="size-3" />
              </Link>
            </div>
            {tasks.isLoading ? <Skeleton className="h-32" /> :
             !taskList.length ? (
               <p className="text-sm text-[var(--color-fg-muted)] py-8 text-center">No tasks yet — orders containing your products will appear here.</p>
             ) : (
              <div className="divide-y divide-[var(--color-border)]">
                {taskList.slice(0, 5).map((t) => (
                  <div key={t.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-medium text-sm truncate">{t.title}</div>
                      <div className="text-xs text-[var(--color-fg-muted)]">Order {t.orderNumber} · Qty {t.quantity} · {fmtDateTime(t.createdAt)}</div>
                    </div>
                    <Badge tone={t.status === "PENDING" ? "warning" : t.status === "DELIVERED" ? "success" : "primary"}>{t.status}</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="size-4 text-[var(--color-primary)]" />
              <h2 className="text-lg font-semibold">Quick actions</h2>
            </div>
            <div className="space-y-2">
              <Link href="/supplier/products" className="flex items-center gap-3 p-3 rounded-lg hover:bg-[var(--color-bg-muted)] transition">
                <span className="size-8 rounded-md bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center"><Package className="size-4" /></span>
                <div className="flex-1">
                  <div className="text-sm font-medium">Add a product</div>
                  <div className="text-xs text-[var(--color-fg-muted)]">Create a new listing</div>
                </div>
                <ArrowRight className="size-4 text-[var(--color-fg-muted)]" />
              </Link>
              <Link href="/supplier/fulfillment" className="flex items-center gap-3 p-3 rounded-lg hover:bg-[var(--color-bg-muted)] transition">
                <span className="size-8 rounded-md bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center"><Truck className="size-4" /></span>
                <div className="flex-1">
                  <div className="text-sm font-medium">Process orders</div>
                  <div className="text-xs text-[var(--color-fg-muted)]">{counts.PENDING ?? 0} pending</div>
                </div>
                <ArrowRight className="size-4 text-[var(--color-fg-muted)]" />
              </Link>
              <Link href="/supplier/inventory" className="flex items-center gap-3 p-3 rounded-lg hover:bg-[var(--color-bg-muted)] transition">
                <span className="size-8 rounded-md bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center"><ClipboardList className="size-4" /></span>
                <div className="flex-1">
                  <div className="text-sm font-medium">Manage inventory</div>
                  <div className="text-xs text-[var(--color-fg-muted)]">Update on-hand stock</div>
                </div>
                <ArrowRight className="size-4 text-[var(--color-fg-muted)]" />
              </Link>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
