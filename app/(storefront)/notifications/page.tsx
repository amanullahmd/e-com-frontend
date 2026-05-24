"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell, BellOff, Check } from "lucide-react";
import { notificationApi } from "../../../src/modules/notification/api/notificationApi";
import { RouteGuard } from "../../../src/modules/identity/components/RouteGuard";
import { Card, CardBody } from "../../../src/shared/components/Card";
import { Skeleton } from "../../../src/shared/components/Skeleton";
import { EmptyState } from "../../../src/shared/components/EmptyState";
import { Button } from "../../../src/shared/components/Button";
import { Badge } from "../../../src/shared/components/Badge";
import { fmtDateTime } from "../../../src/shared/utils/format";

export default function NotificationsPage() {
  return <RouteGuard><NotificationsInner /></RouteGuard>;
}

function NotificationsInner() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["notifications"], queryFn: () => notificationApi.list() });
  const markRead = useMutation({
    mutationFn: (id: string) => notificationApi.markRead(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Notifications</h1>
      {isLoading ? <Skeleton className="h-64" /> :
       !data?.content.length ? (
         <EmptyState icon={<BellOff className="size-6" />} title="No notifications" description="You're all caught up!" />
       ) : (
        <div className="space-y-2">
          {data.content.map((n) => (
            <Card key={n.id} className={n.read ? "opacity-70" : ""}>
              <CardBody className="flex items-start gap-3">
                <div className="size-9 rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] flex items-center justify-center shrink-0">
                  <Bell className="size-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-medium">{n.title}</span>
                    {!n.read && <Badge tone="primary">New</Badge>}
                  </div>
                  <p className="text-sm text-[var(--color-fg-muted)]">{n.body}</p>
                  <p className="text-xs text-[var(--color-fg-muted)] mt-1">{fmtDateTime(n.createdAt)}</p>
                </div>
                {!n.read && (
                  <Button size="sm" variant="ghost" onClick={() => markRead.mutate(n.id)}>
                    <Check className="size-4" />
                  </Button>
                )}
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
