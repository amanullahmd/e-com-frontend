"use client";
import { useState } from "react";
import { Warehouse } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useUser } from "../../../../src/modules/identity/hooks/useAuth";
import { useProducts } from "../../../../src/modules/catalog/hooks/useCatalog";
import { inventoryApi } from "../../../../src/modules/inventory/api/inventoryApi";
import { parseError } from "../../../../src/shared/api/http";
import { Card, CardBody } from "../../../../src/shared/components/Card";
import { Input } from "../../../../src/shared/components/Input";
import { Button } from "../../../../src/shared/components/Button";
import { Skeleton } from "../../../../src/shared/components/Skeleton";

export default function InventoryPage() {
  const user = useUser();
  const qc = useQueryClient();
  const products = useProducts({ supplierCompanyId: user?.id, size: 50 }, { enabled: !!user });
  const [warehouseId, setWarehouseId] = useState("");
  const [stocks, setStocks] = useState<Record<string, number>>({});
  const update = useMutation({
    mutationFn: ({ productId, onHand }: { productId: string; onHand: number }) =>
      inventoryApi.setStock(productId, warehouseId, onHand),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["inventory"] }); toast.success("Stock updated"); },
    onError: (e) => toast.error(parseError(e).message ?? "Failed"),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Inventory</h1>
        <p className="text-[var(--color-fg-muted)] mt-1">Update on-hand stock per warehouse.</p>
      </div>

      <Card>
        <CardBody>
          <label className="text-sm font-medium block mb-2">Warehouse ID</label>
          <Input
            placeholder="Paste your warehouse UUID"
            value={warehouseId}
            onChange={(e) => setWarehouseId(e.target.value)}
            hint="Warehouses are configured by your admin team. Ask your admin for the warehouse UUID if you don't have one."
          />
        </CardBody>
      </Card>

      {products.isLoading ? (
        <div className="space-y-3">{Array.from({length:3}).map((_,i)=><Skeleton key={i} className="h-20" />)}</div>
      ) : (
        <div className="space-y-3">
          {products.data?.content.map((p) => (
            <InventoryRow key={p.id} product={p} warehouseId={warehouseId}
              value={stocks[p.id]}
              onChange={(v) => setStocks((s) => ({ ...s, [p.id]: v }))}
              onSave={() => update.mutate({ productId: p.id, onHand: stocks[p.id] })}
              saving={update.isPending}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function InventoryRow({ product, warehouseId, value, onChange, onSave, saving }:
  { product: { id: string; title: string; sku: string }; warehouseId: string; value?: number;
    onChange: (v: number) => void; onSave: () => void; saving: boolean }) {
  const avail = useQuery({
    queryKey: ["inventory", "avail", product.id],
    queryFn: () => inventoryApi.available(product.id),
  });
  return (
    <Card>
      <CardBody className="flex items-center gap-4">
        <Warehouse className="size-5 text-[var(--color-primary)] shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="font-medium truncate">{product.title}</div>
          <div className="text-xs text-[var(--color-fg-muted)]">SKU {product.sku} · Available: <span className="font-semibold text-[var(--color-fg)]">{avail.data?.available ?? "…"}</span></div>
        </div>
        <div className="flex items-center gap-2">
          <input type="number" min={0} placeholder="New stock"
            className="h-9 w-24 rounded-md border border-[var(--color-border)] bg-[var(--color-card)] px-3 text-sm"
            value={value ?? ""}
            onChange={(e) => onChange(Number(e.target.value))} />
          <Button size="sm" disabled={!warehouseId || value === undefined} loading={saving} onClick={onSave}>
            Update
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
