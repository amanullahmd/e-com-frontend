import { http } from "../../../shared/api/http";
import type { ApiEnvelope } from "../../../shared/types/api";

export interface CompanyResponse {
  id: string;
  name: string;
  vatNumber?: string;
  addressLine1?: string;
  city?: string;
  country?: string;
  approved: boolean;
  ownerUserId?: string;
  createdAt: string;
}

export interface CreateCompanyRequest {
  name: string;
  vatNumber?: string;
  addressLine1?: string;
  city?: string;
  country?: string;
}

export const companyApi = {
  mine: () =>
    http.get<ApiEnvelope<CompanyResponse[]>>("/companies/me").then((r) => r.data.data),
  create: (b: CreateCompanyRequest) =>
    http.post<ApiEnvelope<CompanyResponse>>("/companies", b).then((r) => r.data.data),
};
