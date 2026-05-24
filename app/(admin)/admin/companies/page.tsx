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

export default function CompaniesPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin", "companies-pending"], queryFn: () => adminApi.pendingCompanies() });
  const ok = (msg: string) => () => { qc.invalidateQueries({ queryKey: ["admin", "companies-pending"] }); toast.success(msg); };
  const fail = (e: unknown) => toast.error(parseError(e).message ?? "Failed");
  const approve = useMutation({ mutationFn: adminApi.approveCompany, onSuccess: ok("Approved"), onError: fail });
  const reject = useMutation({ mutationFn: adminApi.rejectCompany, onSuccess: ok("Rejected"), onError: fail });

  if (isLoading) return <Skeleton className="h-64" />;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Company verification</h1>
        <p className="text-[var(--color-fg-muted)] mt-1">B2B companies pending approval.</p>
      </div>
      {!data?.length ? (
        <EmptyState title="No pending companies" description="All caught up!" />
      ) : (
        <div className="space-y-3">
          {data.map((c) => (
            <Card key={c.id}>
              <CardBody className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium">{c.name ?? "Unnamed"}</div>
                  <div className="text-xs text-[var(--color-fg-muted)]">{c.city ? `${c.city} · ` : ""}Submitted {fmtDate(c.createdAt)}</div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => reject.mutate(c.id)}><X className="size-4" />Reject</Button>
                  <Button size="sm" onClick={() => approve.mutate(c.id)}><Check className="size-4" />Approve</Button>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
