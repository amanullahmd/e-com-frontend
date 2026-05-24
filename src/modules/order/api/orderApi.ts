import { http } from "../../../shared/api/http";
import type { ApiEnvelope, PageResponse } from "../../../shared/types/api";
import type { OrderResponse, PlaceOrderRequest, UpdateStatusRequest } from "../types";

export const orderApi = {
  place: (b: PlaceOrderRequest) =>
    http.post<ApiEnvelope<OrderResponse>>("/orders", b).then((r) => r.data.data),
  get: (id: string) =>
    http.get<ApiEnvelope<OrderResponse>>(`/orders/${id}`).then((r) => r.data.data),
  mine: (page = 0, size = 10) =>
    http.get<ApiEnvelope<PageResponse<OrderResponse>>>("/orders/me", { params: { page, size } }).then((r) => r.data.data),
  updateStatus: (id: string, b: UpdateStatusRequest) =>
    http.patch<ApiEnvelope<OrderResponse>>(`/orders/${id}/status`, b).then((r) => r.data.data),
};
