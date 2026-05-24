"use client";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight, Bell, CreditCard, HelpCircle, MapPin, Package, ShieldCheck, ShoppingBag, Sparkles,
} from "lucide-react";
import { RouteGuard } from "../../../src/modules/identity/components/RouteGuard";
import { useUser } from "../../../src/modules/identity/hooks/useAuth";
import { customerApi } from "../../../src/modules/customer/api/customerApi";
import { orderApi } from "../../../src/modules/order/api/orderApi";
import { notificationApi } from "../../../src/modules/notification/api/notificationApi";
import { Card, CardBody } from "../../../src/shared/components/Card";
import { Badge } from "../../../src/shared/components/Badge";
import { Skeleton } from "../../../src/shared/components/Skeleton";
import { initials, fmtDateTime, fmtMoney } from "../../../src/shared/utils/format";

function AccountInner() {
  const user = useUser();
  const addrs = useQuery({ enabled: !!user, queryKey: ["customer", "addresses", user?.id], queryFn: () => customerApi.listAddresses() });
  const orders = useQuery({ enabled: !!user, queryKey: ["orders", "me", user?.id, 0, 5], queryFn: () => orderApi.mine(0, 5) });
  const unread = useQuery({ enabled: !!user, queryKey: ["notifications", "unread", user?.id], queryFn: () => notificationApi.unreadCount() });
  if (!user) return null;

  const stats = [
    { label: "Orders placed", value: orders.data?.totalElements ?? 0, icon: ShoppingBag },
    { label: "Saved addresses", value: addrs.data?.length ?? 0, icon: MapPin },
    { label: "Unread alerts", value: unread.data?.count ?? 0, icon: Bell },
    { label: "Active perks", value: user.permissions.length, icon: Sparkles },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-6">
      {/* Hero card */}
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 p-8 text-white">
          <div className="flex items-center gap-5">
            <div className="size-20 rounded-full bg-white/15 backdrop-blur flex items-center justify-center text-2xl font-bold border border-white/20">
              {initials(user.firstName, user.lastName)}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold">Welcome back, {user.firstName}</h1>
              <p className="text-white/80 mt-1">{user.email}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {user.roles.map((r) => (
                  <span key={r} className="px-2 py-0.5 rounded-full bg-white/15 text-xs font-medium">{r}</span>
                ))}
              </div>
            </div>
            <div className="hidden md:flex flex-col gap-2 items-end">
              <Link href="/account/profile" className="text-sm text-white/90 hover:text-white inline-flex items-center gap-1">Edit profile <ArrowRight className="size-3.5" /></Link>
              <Link href="/account/settings" className="text-sm text-white/90 hover:text-white inline-flex items-center gap-1">Settings <ArrowRight className="size-3.5" /></Link>
              <Link href="/orders" className="text-sm text-white/90 hover:text-white inline-flex items-center gap-1">My orders <ArrowRight className="size-3.5" /></Link>
            </div>
          </div>
        </div>
      </Card>

      {/* Stat row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardBody>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[var(--color-fg-muted)] uppercase tracking-wide">{s.label}</span>
                <span className="size-8 rounded-md bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center">
                  <s.icon className="size-4" />
                </span>
              </div>
              <div className="text-2xl font-bold tracking-tight">{s.value}</div>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-4">
        {/* Recent orders */}
        <Card>
          <CardBody>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2"><Package className="size-4 text-[var(--color-primary)]" /> Recent orders</h2>
              <Link href="/orders" className="text-sm text-[var(--color-primary)] hover:underline">View all →</Link>
            </div>
            {orders.isLoading ? <Skeleton className="h-32" /> :
             !orders.data?.content.length ? (
               <p className="text-sm text-[var(--color-fg-muted)] py-8 text-center">No orders yet. <Link href="/products" className="text-[var(--color-primary)] hover:underline">Start shopping →</Link></p>
             ) : (
              <div className="divide-y divide-[var(--color-border)]">
                {orders.data.content.slice(0, 5).map((o) => (
                  <Link key={o.id} href={`/orders/${o.id}`} className="py-3 flex items-center justify-between gap-3 hover:bg-[var(--color-bg-muted)]/50 -mx-2 px-2 rounded transition">
                    <div className="min-w-0">
                      <div className="text-sm font-medium">{o.orderNumber}</div>
                      <div className="text-xs text-[var(--color-fg-muted)]">{fmtDateTime(o.createdAt)} · {o.items.length} item{o.items.length !== 1 && "s"}</div>
                    </div>
                    <Badge tone={o.status === "DELIVERED" ? "success" : o.status === "PENDING" ? "warning" : "primary"}>{o.status}</Badge>
                    <div className="font-semibold w-24 text-right">{fmtMoney(o.totalAmount, o.currency)}</div>
                  </Link>
                ))}
              </div>
            )}
          </CardBody>
        </Card>

        {/* Side cards */}
        <div className="space-y-4">
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold flex items-center gap-2 mb-3"><MapPin className="size-4 text-[var(--color-primary)]" /> Addresses</h2>
              {addrs.isLoading ? <Skeleton className="h-12" /> :
               !addrs.data?.length ? <p className="text-sm text-[var(--color-fg-muted)]">No saved addresses yet.</p> : (
                <div className="space-y-2 text-sm">
                  {addrs.data.slice(0, 2).map((a) => (
                    <div key={a.id} className="rounded-md border border-[var(--color-border)] p-2.5">
                      <div className="font-medium">{a.line1}</div>
                      <div className="text-xs text-[var(--color-fg-muted)]">{a.city}, {a.region} {a.postalCode} · {a.country}</div>
                    </div>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold flex items-center gap-2 mb-3"><ShieldCheck className="size-4 text-[var(--color-primary)]" /> Account &amp; perks</h2>
              <div className="space-y-2">
                <Row icon={<CreditCard className="size-3.5" />} label="Payment methods" right="Coming soon" />
                <Row icon={<HelpCircle className="size-3.5" />} label="Help &amp; support" right={<Link href="/products" className="text-[var(--color-primary)] hover:underline">FAQ →</Link>} />
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Row({ icon, label, right }: { icon: React.ReactNode; label: React.ReactNode; right: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between text-sm py-1.5">
      <span className="inline-flex items-center gap-2 text-[var(--color-fg-muted)]">{icon}{label}</span>
      <span className="text-xs">{right}</span>
    </div>
  );
}

export default function AccountPage() {
  return <RouteGuard><AccountInner /></RouteGuard>;
}
