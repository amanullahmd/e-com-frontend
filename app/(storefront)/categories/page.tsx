"use client";
import Link from "next/link";
import { useCategories } from "../../../src/modules/catalog/hooks/useCatalog";
import { Skeleton } from "../../../src/shared/components/Skeleton";

export default function CategoriesPage() {
  const { data, isLoading } = useCategories();
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Categories</h1>
      <p className="text-[var(--color-fg-muted)] mb-8">Find what you&apos;re looking for.</p>
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-32" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {data?.map((c) => (
            <Link key={c.id} href={`/products?categoryId=${c.id}`}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 hover:border-[var(--color-primary)] transition group">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">📦</div>
              <h3 className="font-semibold mb-1">{c.name}</h3>
              {c.description && <p className="text-xs text-[var(--color-fg-muted)] line-clamp-2">{c.description}</p>}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
