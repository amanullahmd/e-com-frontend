"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Search, Filter } from "lucide-react";
import { useProducts, useCategories } from "../../../src/modules/catalog/hooks/useCatalog";
import { ProductCard } from "../../../src/modules/catalog/components/ProductCard";
import { Skeleton } from "../../../src/shared/components/Skeleton";
import { EmptyState } from "../../../src/shared/components/EmptyState";
import { Pagination } from "../../../src/shared/components/Pagination";

export function ProductsClient() {
  const sp = useSearchParams();
  const router = useRouter();
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState(sp.get("search") ?? "");
  const categoryId = sp.get("categoryId") ?? undefined;

  useEffect(() => { setSearch(sp.get("search") ?? ""); setPage(0); }, [sp]);

  const cats = useCategories();
  const { data, isLoading } = useProducts({ page, size: 12, search: search || undefined, categoryId, status: "ACTIVE" });

  const onCat = (id?: string) => {
    const params = new URLSearchParams(sp.toString());
    if (id) params.set("categoryId", id); else params.delete("categoryId");
    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-[var(--color-fg-muted)] mt-1">{data?.totalElements ?? 0} items</p>
        </div>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[var(--color-fg-muted)]" />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            placeholder="Search products…"
            className="w-full h-10 pl-9 pr-3 rounded-md border border-[var(--color-border)] bg-[var(--color-card)] text-sm focus:border-[var(--color-primary)] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-[240px_1fr] gap-8">
        <aside className="space-y-1">
          <div className="flex items-center gap-2 mb-3 text-sm font-semibold">
            <Filter className="size-4" /> Categories
          </div>
          <button onClick={() => onCat(undefined)}
            className={`w-full text-left px-3 py-2 rounded-md text-sm ${!categoryId ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)] font-medium" : "hover:bg-[var(--color-bg-muted)]"}`}>
            All categories
          </button>
          {cats.data?.map((c) => (
            <button key={c.id} onClick={() => onCat(c.id)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm ${categoryId === c.id ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)] font-medium" : "hover:bg-[var(--color-bg-muted)]"}`}>
              {c.name}
            </button>
          ))}
        </aside>

        <div>
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Array.from({ length: 9 }).map((_, i) => <Skeleton key={i} className="h-72" />)}
            </div>
          ) : data && data.content.length > 0 ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {data.content.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
              <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
            </>
          ) : (
            <EmptyState title="No products found" description="Try adjusting your filters or search." />
          )}
        </div>
      </div>
    </div>
  );
}
