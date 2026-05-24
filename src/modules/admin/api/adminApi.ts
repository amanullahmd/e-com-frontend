import { http } from "../../../shared/api/http";
import type { ApiEnvelope, PageResponse } from "../../../shared/types/api";

export interface AdminUser {
  id: string; email: string; firstName: string; lastName: string;
  status: string; emailVerified: boolean; createdAt: string;
  roles: Array<{ name: string }>;
}

export interface PendingCompany {
  id: string;
  name: string;
  city?: string;
  country?: string;
  approved: boolean;
  ownerUserId?: string;
  createdAt: string;
}

export interface PendingSupplier {
  id: string;
  companyName?: string;
  name?: string;
  createdAt: string;
  status?: string;
  approved?: boolean;
}

export const adminApi = {
  users: (page = 0, size = 20) =>
    http.get<ApiEnvelope<PageResponse<AdminUser>>>("/admin/users", { params: { page, size } }).then((r) => r.data.data),
  updateUserStatus: (id: string, status: string) =>
    http.patch(`/admin/users/${id}/status`, { status }),
  pendingSuppliers: () =>
    http.get<ApiEnvelope<PendingSupplier[]>>("/admin/suppliers/pending").then((r) => r.data.data),
  approveSupplier: (id: string) =>
    http.patch(`/admin/suppliers/${id}/approve`),
  suspendSupplier: (id: string) =>
    http.patch(`/admin/suppliers/${id}/suspend`),
  pendingCompanies: () =>
    http.get<ApiEnvelope<PendingCompany[]>>("/admin/companies/pending").then((r) => r.data.data),
  approveCompany: (id: string) => http.patch(`/admin/companies/${id}/approve`),
  rejectCompany: (id: string) => http.patch(`/admin/companies/${id}/reject`),
  updateProductStatus: (id: string, status: string) =>
    http.patch(`/admin/products/${id}/status`, { status }),
};

export interface DashboardSummary {
  totalUsers: number;
  totalOrders: number;
  revenueToday: number;
  pendingCompanies: number;
  pendingSuppliers: number;
  ordersByStatus: Array<{ status: string; count: number }>;
}

export const analyticsApi = {
  dashboard: () =>
    http.get<ApiEnvelope<DashboardSummary>>("/analytics/dashboard").then((r) => r.data.data),
  ordersStatus: () =>
    http.get<ApiEnvelope<Array<{ status: string; count: number }>>>("/analytics/orders/status").then((r) => r.data.data),
  revenue: (from: string, to: string) =>
    http.get<ApiEnvelope<Array<{ date: string; amount: number }>>>("/analytics/revenue", { params: { from, to } }).then((r) => r.data.data),
};
