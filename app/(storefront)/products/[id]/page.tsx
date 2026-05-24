"use client";
import { use, useState } from "react";
import { ImageOff, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { useProduct } from "../../../../src/modules/catalog/hooks/useCatalog";
import { useAddToCart } from "../../../../src/modules/cart/hooks/useCart";
import { useUser } from "../../../../src/modules/identity/hooks/useAuth";
import { Button } from "../../../../src/shared/components/Button";
import { Badge } from "../../../../src/shared/components/Badge";
import { Skeleton } from "../../../../src/shared/components/Skeleton";
import { fmtMoney } from "../../../../src/shared/utils/format";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: p, isLoading } = useProduct(id);
  const user = useUser();
  const add = useAddToCart();
  const [qty, setQty] = useState(1);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-12">
        <Skeleton className="aspect-square rounded-xl" />
        <div className="space-y-3">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-24" />
        </div>
      </div>
    );
  }
  if (!p) return <div className="max-w-7xl mx-auto p-10">Not found.</div>;

  const img = p.images?.[0]?.url;
  const handleAdd = () => {
    if (!user) {
      toast.info("Please sign in to add to cart");
      router.push("/login");
      return;
    }
    add.mutate({ productId: p.id, quantity: qty });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-12">
      <div className="aspect-square rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-muted)] flex items-center justify-center overflow-hidden">
        {img ? (
          <img src={img} alt={p.title} className="size-full object-cover" />
        ) : (
          <ImageOff className="size-16 text-[var(--color-fg-muted)]/40" />
        )}
      </div>
      <div className="space-y-5">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge tone="primary">{p.status}</Badge>
            <span className="text-xs text-[var(--color-fg-muted)]">SKU: {p.sku}</span>
          </div>
          <h1 className="text-3xl font-bold">{p.title}</h1>
        </div>
        <div className="flex items-baseline gap-3">
          <span className="text-4xl font-bold">{fmtMoney(p.retailAmount, p.currency)}</span>
          {p.wholesaleAmount && (
            <span className="text-[var(--color-fg-muted)]">Wholesale {fmtMoney(p.wholesaleAmount, p.currency)}</span>
          )}
        </div>
        {p.description && <p className="text-[var(--color-fg-muted)] leading-relaxed">{p.description}</p>}
        {Object.keys(p.attributes ?? {}).length > 0 && (
          <div className="border-t border-[var(--color-border)] pt-4">
            <h3 className="font-semibold text-sm mb-3">Specifications</h3>
            <dl className="grid grid-cols-2 gap-2 text-sm">
              {Object.entries(p.attributes).map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[var(--color-fg-muted)] capitalize">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        <div className="flex items-center gap-3 pt-4">
          <div className="flex items-center border border-[var(--color-border)] rounded-md">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-2 hover:bg-[var(--color-bg-muted)]"><Minus className="size-4" /></button>
            <span className="px-4 w-10 text-center font-medium">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="p-2 hover:bg-[var(--color-bg-muted)]"><Plus className="size-4" /></button>
          </div>
          <Button size="lg" onClick={handleAdd} loading={add.isPending} className="flex-1">Add to cart</Button>
        </div>
        <div className="grid grid-cols-2 gap-3 pt-4">
          <div className="flex items-center gap-2 p-3 rounded-md bg-[var(--color-bg-muted)] text-sm">
            <Truck className="size-4 text-[var(--color-primary)]" /> Free shipping over $50
          </div>
          <div className="flex items-center gap-2 p-3 rounded-md bg-[var(--color-bg-muted)] text-sm">
            <ShieldCheck className="size-4 text-[var(--color-primary)]" /> Verified supplier
          </div>
        </div>
      </div>
    </div>
  );
}
