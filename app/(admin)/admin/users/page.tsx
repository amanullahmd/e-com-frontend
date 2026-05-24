"use client";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { adminApi } from "../../../../src/modules/admin/api/adminApi";
import { parseError } from "../../../../src/shared/api/http";
import { Card, CardBody } from "../../../../src/shared/components/Card";
import { Badge } from "../../../../src/shared/components/Badge";
import { Button } from "../../../../src/shared/components/Button";
import { Pagination } from "../../../../src/shared/components/Pagination";
import { Skeleton } from "../../../../src/shared/components/Skeleton";
import { initials, fmtDate } from "../../../../src/shared/utils/format";

export default function UsersPage() {
  const qc = useQueryClient();
  const [page, setPage] = useState(0);
  const { data, isLoading } = useQuery({ queryKey: ["admin", "users", page], queryFn: () => adminApi.users(page, 20) });
  const upd = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => adminApi.updateUserStatus(id, status),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin", "users"] }); toast.success("Updated"); },
    onError: (e) => toast.error(parseError(e).message ?? "Failed"),
  });

  if (isLoading) return <Skeleton className="h-96" />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Users</h1>
        <p className="text-[var(--color-fg-muted)] mt-1">{data?.totalElements ?? 0} accounts</p>
      </div>
      <Card>
        <CardBody className="!p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-[var(--color-fg-muted)] uppercase tracking-wider bg-[var(--color-bg-muted)]">
                <th className="p-4">User</th>
                <th className="p-4">Roles</th>
                <th className="p-4">Status</th>
                <th className="p-4">Joined</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {data?.content.map((u) => (
                <tr key={u.id} className="hover:bg-[var(--color-bg-muted)]/40">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="size-9 rounded-full bg-[var(--color-primary)] text-[var(--color-primary-fg)] flex items-center justify-center text-xs font-bold">
                        {initials(u.firstName, u.lastName)}
                      </div>
                      <div>
                        <div className="font-medium">{u.firstName} {u.lastName}</div>
                        <div className="text-xs text-[var(--color-fg-muted)]">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-1 flex-wrap">
                      {u.roles.map((r) => <Badge key={r.name} tone="primary">{r.name}</Badge>)}
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge tone={u.status === "ACTIVE" ? "success" : "warning"}>{u.status}</Badge>
                  </td>
                  <td className="p-4 text-[var(--color-fg-muted)]">{fmtDate(u.createdAt)}</td>
                  <td className="p-4 text-right">
                    {u.status === "ACTIVE" ? (
                      <Button size="sm" variant="outline" onClick={() => upd.mutate({ id: u.id, status: "SUSPENDED" })}>Suspend</Button>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => upd.mutate({ id: u.id, status: "ACTIVE" })}>Activate</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardBody>
      </Card>
      {data && <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />}
    </div>
  );
}
