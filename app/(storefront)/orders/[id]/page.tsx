"use client";
import { use } from "react";
import Link from "next/link";
import { Check, Circle, MapPin, Package, Truck } from "lucide-react";
import { useOrder } from "../../../../src/modules/order/hooks/useOrders";
import { Badge } from "../../../../src/shared/components/Badge";
import { Card, CardBody } from "../../../../src/shared/components/Card";
import { Skeleton } from "../../../../src/shared/components/Skeleton";
import { fmtDateTime, fmtMoney } from "../../../../src/shared/utils/format";

const STEPS = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"] as const;

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: o, isLoading } = useOrder(id);
  if (isLoading) return <div className="max-w-5xl mx-auto px-6 py-10"><Skeleton className="h-96" /></div>;
  if (!o) return <div className="p-10">Order not found.</div>;

  const stepIdx = STEPS.indexOf(o.status as typeof STEPS[number]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 space-y-6">
      <div>
        <Link href="/orders" className="text-sm text-[var(--color-primary)] hover:underline">← Back to orders</Link>
        <div className="flex items-start justify-between mt-3">
          <div>
            <h1 className="text-3xl font-bold">Order #{o.orderNumber}</h1>
            <p className="text-[var(--color-fg-muted)] text-sm mt-1">Placed {fmtDateTime(o.createdAt)}</p>
          </div>
          <div className="flex gap-2">
            <Badge tone="primary">{o.status}</Badge>
            <Badge tone={o.paymentStatus === "PAID" ? "success" : "warning"}>{o.paymentStatus}</Badge>
          </div>
        </div>
      </div>

      {o.status !== "CANCELLED" && o.status !== "RETURNED" && (
        <Card>
          <CardBody>
            <h3 className="font-semibold flex items-center gap-2 mb-5"><Truck className="size-4 text-[var(--color-primary)]" /> Tracking</h3>
            <ol className="grid grid-cols-5 gap-2">
              {STEPS.map((s, i) => {
                const done = i <= stepIdx;
                return (
                  <li key={s} className="flex flex-col items-center">
                    <div className={`size-9 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                      done ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]" : "border-[var(--color-border)] text-[var(--color-fg-muted)]"
                    }`}>
                      {done ? <Check className="size-4" /> : <Circle className="size-3" />}
                    </div>
                    <span className={`text-xs mt-2 font-medium ${done ? "" : "text-[var(--color-fg-muted)]"}`}>{s.replace("_", " ")}</span>
                  </li>
                );
              })}
            </ol>
          </CardBody>
        </Card>
      )}

      <div className="grid md:grid-cols-[1fr_320px] gap-6">
        <Card>
          <CardBody>
            <h3 className="font-semibold flex items-center gap-2 mb-4"><Package className="size-4 text-[var(--color-primary)]" /> Items</h3>
            <div className="divide-y divide-[var(--color-border)]">
              {o.items.map((it) => (
                <div key={it.id} className="py-3 flex justify-between gap-4">
                  <div>
                    <Link href={`/products/${it.productId}`} className="font-medium hover:text-[var(--color-primary)]">{it.title}</Link>
                    <div className="text-xs text-[var(--color-fg-muted)]">SKU {it.sku} · Qty {it.quantity}</div>
                  </div>
                  <div className="font-semibold">{fmtMoney(it.lineAmount, o.currency)}</div>
                </div>
              ))}
            </div>
            <div className="border-t border-[var(--color-border)] mt-3 pt-3 flex justify-between font-bold">
              <span>Total</span><span>{fmtMoney(o.totalAmount, o.currency)}</span>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <h3 className="font-semibold flex items-center gap-2 mb-3"><MapPin className="size-4 text-[var(--color-primary)]" /> Shipping</h3>
            <div className="text-sm space-y-0.5">
              <div>{o.shippingAddress?.line1}</div>
              {o.shippingAddress?.line2 && <div>{o.shippingAddress.line2}</div>}
              <div>{o.shippingAddress?.city}, {o.shippingAddress?.region} {o.shippingAddress?.postalCode}</div>
              <div>{o.shippingAddress?.country}</div>
            </div>
            {o.notes && (
              <>
                <h4 className="font-semibold text-sm mt-4 mb-1">Notes</h4>
                <p className="text-sm text-[var(--color-fg-muted)]">{o.notes}</p>
              </>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
