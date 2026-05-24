import { http } from "../../../shared/api/http";
import type { ApiEnvelope } from "../../../shared/types/api";
import type { AddItemRequest, CartResponse, UpdateItemRequest } from "../types";

export const cartApi = {
  get: () => http.get<ApiEnvelope<CartResponse>>("/cart").then((r) => r.data.data),
  add: (b: AddItemRequest) => http.post<ApiEnvelope<CartResponse>>("/cart/items", b).then((r) => r.data.data),
  update: (itemId: string, b: UpdateItemRequest) =>
    http.patch<ApiEnvelope<CartResponse>>(`/cart/items/${itemId}`, b).then((r) => r.data.data),
  remove: (itemId: string) =>
    http.delete<ApiEnvelope<CartResponse>>(`/cart/items/${itemId}`).then((r) => r.data.data),
  clear: () => http.delete("/cart"),
};
