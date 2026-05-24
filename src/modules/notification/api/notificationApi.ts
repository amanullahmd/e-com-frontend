import { http } from "../../../shared/api/http";
import type { ApiEnvelope, PageResponse } from "../../../shared/types/api";

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: string;
  read: boolean;
  createdAt: string;
}

export const notificationApi = {
  list: (page = 0, size = 30) =>
    http.get<ApiEnvelope<PageResponse<Notification>>>("/notifications", { params: { page, size } }).then((r) => r.data.data),
  unreadCount: () =>
    http.get<ApiEnvelope<{ count: number }>>("/notifications/unread-count").then((r) => r.data.data),
  markRead: (id: string) => http.patch(`/notifications/${id}/read`),
};
