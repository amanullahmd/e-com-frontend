import { http } from "../../../shared/api/http";
import type { ApiEnvelope, PageResponse } from "../../../shared/types/api";

export type FulfillmentStatus = "PENDING" | "PACKED" | "SHIPPED" | "DELIVERED" | "CANCELLED";

export interface FulfillmentTask {
  id: string;
  orderId: string;
  orderNumber: string;
  productId: string;
  sku: string;
  title: string;
  quantity: number;
  status: FulfillmentStatus;
  createdAt: string;
}

export const supplierApi = {
  listTasks: (page = 0, size = 20) =>
    http.get<ApiEnvelope<PageResponse<FulfillmentTask>>>("/supplier/fulfillment-tasks", { params: { page, size } })
      .then((r) => r.data.data),
  getTask: (id: string) =>
    http.get<ApiEnvelope<FulfillmentTask>>(`/supplier/fulfillment-tasks/${id}`).then((r) => r.data.data),
  updateTaskStatus: (id: string, status: FulfillmentStatus) =>
    http.patch<ApiEnvelope<FulfillmentTask>>(`/supplier/fulfillment-tasks/${id}/status`, { status }).then((r) => r.data.data),
};
