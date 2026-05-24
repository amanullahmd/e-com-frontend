import { http } from "../../../shared/api/http";
import type { ApiEnvelope } from "../../../shared/types/api";

export interface AddressResponse {
  id: string;
  label?: string;
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
}

export const customerApi = {
  listAddresses: () =>
    http.get<ApiEnvelope<AddressResponse[]>>("/customers/me/addresses").then((r) => r.data.data),
  addAddress: (b: Omit<AddressResponse, "id">) =>
    http.post<ApiEnvelope<AddressResponse>>("/customers/me/addresses", b).then((r) => r.data.data),
  removeAddress: (id: string) =>
    http.delete(`/customers/me/addresses/${id}`),
};
