import { http } from "../../../shared/api/http";
import type { ApiEnvelope } from "../../../shared/types/api";

export const inventoryApi = {
  available: (productId: string) =>
    http.get<ApiEnvelope<{ available: number }>>(`/inventory/products/${productId}/available`).then((r) => r.data.data),
  setStock: (productId: string, warehouseId: string, onHand: number) =>
    http.post<ApiEnvelope<{ id: string; onHand: number; available: number }>>("/inventory/stock", { productId, warehouseId, onHand })
      .then((r) => r.data.data),
};
