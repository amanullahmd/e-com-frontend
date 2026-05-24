"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Check, X } from "lucide-react";
import { adminApi } from "../../../../src/modules/admin/api/adminApi";
import { parseError } from "../../../../src/shared/api/http";
import { Card, CardBody } from "../../../../src/shared/components/Card";
import { Button } from "../../../../src/shared/components/Button";
import { Skeleton } from "../../../../src/shared/components/Skeleton";
import { EmptyState } from "../../../../src/shared/components/EmptyState";
import { fmtDate } from "../../../../src/shared/utils/format";

export default function PendingSuppliersPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin", "suppliers-pending"], queryFn: () => adminApi.pendingSuppliers() });
  const ok = (msg: string) => () => { qc.invalidateQueries({ queryKey: ["admin", "suppliers-pending"] }); toast.success(msg); };
  const fail = (e: unknown) => toast.error(parseError(e).message ?? "Failed");
  const approve = useMutation({ mutationFn: adminApi.approveSupplier, onSuccess: ok("Approved"), onError: fail });
  const suspend = useMutation({ mutationFn: adminApi.suspendSupplier, onSuccess: ok("Suspended"), onError: fail });

  if (isLoading) return <Skeleton className="h-64" />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Supplier approvals</h1>
        <p className="text-[var(--color-fg-muted)] mt-1">Review pending applications.</p>
      </div>
      {!data?.length ? (
        <EmptyState title="No pending suppliers" description="All caught up!" />
      ) : (
        <div className="space-y-3">
          {data.map((s) => (
            <Card key={s.id}>
              <CardBody className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium">{s.companyName ?? "Unnamed supplier"}</div>
                  <div className="text-xs text-[var(--color-fg-muted)]">Applied {fmtDate(s.createdAt)}</div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => suspend.mutate(s.id)}><X className="size-4" />Reject</Button>
                  <Button size="sm" onClick={() => approve.mutate(s.id)}><Check className="size-4" />Approve</Button>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
