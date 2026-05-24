"use client";
import Link from "next/link";
import { ImageOff, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useCart, useUpdateCartItem, useRemoveCartItem, useClearCart } from "../../../src/modules/cart/hooks/useCart";
import { useAuthReady, useUser } from "../../../src/modules/identity/hooks/useAuth";
import { useProduct } from "../../../src/modules/catalog/hooks/useCatalog";
import { Button } from "../../../src/shared/components/Button";
import { Card, CardBody } from "../../../src/shared/components/Card";
import { EmptyState } from "../../../src/shared/components/EmptyState";
import { Skeleton } from "../../../src/shared/components/Skeleton";
import { fmtMoney } from "../../../src/shared/utils/format";

export default function CartPage() {
  const user = useUser();
  const ready = useAuthReady();
  const { data, isLoading } = useCart();
  const upd = useUpdateCartItem();
  const rm = useRemoveCartItem();
  const clear = useClearCart();

  if (!ready) {
    return <div className="max-w-5xl mx-auto px-6 py-10"><Skeleton className="h-48" /></div>;
  }

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20">
        <EmptyState
          icon={<ShoppingCart className="size-7" />}
          title="Sign in to view your cart"
          description="Your cart syncs across devices when you sign in."
          action={<Link href="/login"><Button>Sign in</Button></Link>}
        />
      </div>
    );
  }

  if (isLoading) return <div className="max-w-5xl mx-auto px-6 py-10"><Skeleton className="h-48" /></div>;

  if (!data || data.items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20">
        <EmptyState
          icon={<ShoppingCart className="size-7" />}
          title="Your cart is empty"
          description="Browse our products and discover great deals."
          action={<Link href="/products"><Button>Start shopping</Button></Link>}
        />
      </div>
    );
  }

  const total = data.subtotal;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Shopping cart</h1>
      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="space-y-3">
          {data.items.map((it) => (
            <CartLine
              key={it.id ?? it.productId}
              productId={it.productId}
              itemId={it.id}
              quantity={it.quantity}
              unitAmount={it.unitAmount}
              lineAmount={it.lineAmount}
              currency={data.currency}
              onInc={() => it.id && upd.mutate({ itemId: it.id, quantity: it.quantity + 1 })}
              onDec={() => it.id && upd.mutate({ itemId: it.id, quantity: Math.max(1, it.quantity - 1) })}
              onRemove={() => it.id && rm.mutate(it.id)}
            />
          ))}
          <div className="flex justify-end pt-2">
            <Button variant="ghost" size="sm" onClick={() => clear.mutate()}>Clear cart</Button>
          </div>
        </div>

        <Card className="h-fit sticky top-20">
          <CardBody className="space-y-3">
            <h3 className="text-lg font-semibold mb-2">Order summary</h3>
            <Row label="Subtotal" value={fmtMoney(data.subtotal, data.currency)} />
            <div className="border-t border-[var(--color-border)] pt-3 mt-1">
              <Row label={<span className="font-semibold text-base">Total</span>}
                   value={<span className="font-bold text-lg">{fmtMoney(total, data.currency)}</span>} />
              <p className="text-xs text-[var(--color-fg-muted)] mt-2">Shipping &amp; taxes calculated at checkout.</p>
            </div>
            <Link href="/checkout"><Button size="lg" className="w-full mt-2">Proceed to checkout</Button></Link>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

function CartLine({
  productId, itemId, quantity, unitAmount, lineAmount, currency,
  onInc, onDec, onRemove,
}: {
  productId: string; itemId?: string; quantity: number;
  unitAmount: number; lineAmount: number; currency: string;
  onInc: () => void; onDec: () => void; onRemove: () => void;
}) {
  const { data: product, isLoading } = useProduct(productId);
  const img = product?.images?.[0]?.url;
  return (
    <Card>
      <CardBody className="flex items-center gap-4">
        <div className="size-20 rounded-md bg-[var(--color-bg-muted)] flex items-center justify-center shrink-0 overflow-hidden">
          {img ? <img src={img} alt={product?.title ?? ""} className="size-full object-cover" /> : <ImageOff className="size-6 text-[var(--color-fg-subtle)]" />}
        </div>
        <div className="flex-1 min-w-0">
          <Link href={`/products/${productId}`} className="font-medium hover:text-[var(--color-primary)] line-clamp-1">
            {isLoading ? "Loading…" : product?.title ?? "Unknown product"}
          </Link>
          {product?.sku && <p className="text-xs text-[var(--color-fg-muted)] mt-0.5">SKU {product.sku}</p>}
          <p className="text-sm font-semibold mt-1">{fmtMoney(unitAmount, currency)}</p>
        </div>
        <div className="flex items-center border border-[var(--color-border)] rounded-md bg-[var(--color-card)]">
          <button onClick={onDec} disabled={!itemId} aria-label="Decrease quantity"
                  className="p-2 hover:bg-[var(--color-bg-muted)] disabled:opacity-40"><Minus className="size-3" /></button>
          <span className="px-3 text-sm font-medium w-8 text-center">{quantity}</span>
          <button onClick={onInc} disabled={!itemId} aria-label="Increase quantity"
                  className="p-2 hover:bg-[var(--color-bg-muted)] disabled:opacity-40"><Plus className="size-3" /></button>
        </div>
        <div className="text-right w-24">
          <div className="font-semibold">{fmtMoney(lineAmount, currency)}</div>
        </div>
        <button onClick={onRemove} disabled={!itemId} aria-label="Remove from cart"
          className="p-2 rounded-md text-[var(--color-fg-muted)] hover:text-[var(--color-danger)] hover:bg-[var(--color-danger-soft)]">
          <Trash2 className="size-4" />
        </button>
      </CardBody>
    </Card>
  );
}

function Row({ label, value }: { label: React.ReactNode; value: React.ReactNode }) {
  return <div className="flex justify-between text-sm"><span className="text-[var(--color-fg-muted)]">{label}</span><span>{value}</span></div>;
}
