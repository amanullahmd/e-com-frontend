import Link from "next/link";
import { ImageOff } from "lucide-react";
import type { ProductResponse } from "../types";
import { Badge } from "../../../shared/components/Badge";
import { fmtMoney } from "../../../shared/utils/format";

export function ProductCard({ product }: { product: ProductResponse }) {
  const img = product.images?.[0]?.url;
  return (
    <Link
      href={`/products/${product.id}`}
      className="group block rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden transition-all hover:shadow-[var(--shadow-lift)] hover:-translate-y-0.5"
    >
      <div className="aspect-square bg-[var(--color-bg-muted)] flex items-center justify-center overflow-hidden">
        {img ? (
          <img src={img} alt={product.title} className="size-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <ImageOff className="size-10 text-[var(--color-fg-muted)]/40" />
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-medium text-sm line-clamp-2 group-hover:text-[var(--color-primary)]">{product.title}</h3>
          {product.status === "DRAFT" && <Badge tone="warning">Draft</Badge>}
        </div>
        <p className="text-xs text-[var(--color-fg-muted)] mb-3">SKU: {product.sku}</p>
        <div className="flex items-end justify-between">
          <span className="text-lg font-bold">{fmtMoney(product.retailAmount, product.currency)}</span>
          {product.wholesaleAmount && (
            <span className="text-xs text-[var(--color-fg-muted)]">B2B {fmtMoney(product.wholesaleAmount, product.currency)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
