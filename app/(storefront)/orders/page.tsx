"use client";
import Link from "next/link";
import { useState } from "react";
import { Package } from "lucide-react";
import { useMyOrders } from "../../../src/modules/order/hooks/useOrders";
import { RouteGuard } from "../../../src/modules/identity/components/RouteGuard";
import { Card, CardBody } from "../../../src/shared/components/Card";
import { Badge } from "../../../src/shared/components/Badge";
import { Skeleton } from "../../../src/shared/components/Skeleton";
import { EmptyState } from "../../../src/shared/components/EmptyState";
import { Button } from "../../../src/shared/components/Button";
import { Pagination } from "../../../src/shared/components/Pagination";
import { fmtDateTime, fmtMoney } from "../../../src/shared/utils/format";
import type { OrderStatus } from "../../../src/modules/order/types";

const TONE: Record<OrderStatus, "neutral" | "primary" | "success" | "warning" | "danger"> = {
  PENDING: "warning", CONFIRMED: "primary", PROCESSING: "primary", READY_FOR_SHIPMENT: "primary",
  SHIPPED: "primary", DELIVERED: "success", CANCELLED: "danger", RETURNED: "danger",
};

export default function OrdersPage() {
  return <RouteGuard><OrdersInner /></RouteGuard>;
}

function OrdersInner() {
  const [page, setPage] = useState(0);
  const { data, isLoading } = useMyOrders(page, 10);

  if (isLoading) return <div className="max-w-5xl mx-auto px-6 py-10 space-y-3">{Array.from({length:3}).map((_,i)=><Skeleton key={i} className="h-24" />)}</div>;

  if (!data || data.content.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20">
        <EmptyState
          icon={<Package className="size-7" />}
          title="No orders yet"
          description="When you place your first order, it'll show up here."
          action={<Link href="/products"><Button>Browse products</Button></Link>}
        />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">My orders</h1>
      <div className="space-y-3">
        {data.content.map((o) => (
          <Link key={o.id} href={`/orders/${o.id}`}>
            <Card className="hover:border-[var(--color-primary)] transition cursor-pointer">
              <CardBody className="flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs text-[var(--color-fg-muted)]">#{o.orderNumber}</span>
                    <Badge tone={TONE[o.status]}>{o.status}</Badge>
                    <Badge tone={o.paymentStatus === "PAID" ? "success" : "neutral"}>{o.paymentStatus}</Badge>
                  </div>
                  <div className="text-sm text-[var(--color-fg-muted)]">{o.items.length} items · {fmtDateTime(o.createdAt)}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg">{fmtMoney(o.totalAmount, o.currency)}</div>
                </div>
              </CardBody>
            </Card>
          </Link>
        ))}
      </div>
      <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
    </div>
  );
}
