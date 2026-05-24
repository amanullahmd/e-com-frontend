"use client";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supplierApi, type FulfillmentStatus } from "../../../../src/modules/supplier/api/supplierApi";
import { parseError } from "../../../../src/shared/api/http";
import { Card, CardBody } from "../../../../src/shared/components/Card";
import { Badge } from "../../../../src/shared/components/Badge";
import { Button } from "../../../../src/shared/components/Button";
import { Pagination } from "../../../../src/shared/components/Pagination";
import { Skeleton } from "../../../../src/shared/components/Skeleton";
import { fmtDateTime } from "../../../../src/shared/utils/format";

const NEXT: Record<FulfillmentStatus, FulfillmentStatus | null> = {
  PENDING: "PACKED", PACKED: "SHIPPED", SHIPPED: "DELIVERED", DELIVERED: null, CANCELLED: null,
};

export default function FulfillmentPage() {
  const qc = useQueryClient();
  const [page, setPage] = useState(0);
  const { data, isLoading } = useQuery({ queryKey: ["supplier", "tasks", page], queryFn: () => supplierApi.listTasks(page) });
  const upd = useMutation({
    mutationFn: ({ id, status }: { id: string; status: FulfillmentStatus }) => supplierApi.updateTaskStatus(id, status),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["supplier", "tasks"] }); toast.success("Status updated"); },
    onError: (e) => toast.error(parseError(e).message ?? "Failed"),
  });

  if (isLoading) return <div className="space-y-3">{Array.from({length:3}).map((_,i)=><Skeleton key={i} className="h-24" />)}</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Fulfillment</h1>
        <p className="text-[var(--color-fg-muted)] mt-1">{data?.totalElements ?? 0} tasks · update status as you process them.</p>
      </div>
      <div className="space-y-3">
        {data?.content.map((t) => {
          const next = NEXT[t.status];
          return (
            <Card key={t.id}>
              <CardBody className="flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{t.title}</span>
                    <Badge tone={t.status === "PENDING" ? "warning" : t.status === "DELIVERED" ? "success" : "primary"}>{t.status}</Badge>
                  </div>
                  <div className="text-sm text-[var(--color-fg-muted)]">
                    Order <span className="font-mono">{t.orderNumber}</span> · SKU {t.sku} · Qty {t.quantity}
                  </div>
                  <div className="text-xs text-[var(--color-fg-muted)] mt-1">Created {fmtDateTime(t.createdAt)}</div>
                </div>
                {next && (
                  <Button size="sm" onClick={() => upd.mutate({ id: t.id, status: next })} loading={upd.isPending}>
                    Mark as {next}
                  </Button>
                )}
              </CardBody>
            </Card>
          );
        })}
        {!data?.content.length && <Card><CardBody><p className="text-center text-[var(--color-fg-muted)] py-8">No tasks.</p></CardBody></Card>}
      </div>
      {data && <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />}
    </div>
  );
}
