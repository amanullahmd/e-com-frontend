import { http } from "../../../shared/api/http";
import type { ApiEnvelope, PageResponse } from "../../../shared/types/api";
import type {
  AttributeDefinitionResponse, CategoryResponse, CreateProductRequest,
  ProductQuery, ProductResponse, UpdateProductRequest,
} from "../types";

export const catalogApi = {
  listProducts: (q: ProductQuery = {}) =>
    http.get<ApiEnvelope<PageResponse<ProductResponse>>>("/catalog/products", { params: q })
      .then((r) => r.data.data),
  getProduct: (id: string) =>
    http.get<ApiEnvelope<ProductResponse>>(`/catalog/products/${id}`).then((r) => r.data.data),
  createProduct: (body: CreateProductRequest) =>
    http.post<ApiEnvelope<ProductResponse>>("/catalog/products", body).then((r) => r.data.data),
  updateProduct: (id: string, body: UpdateProductRequest) =>
    http.patch<ApiEnvelope<ProductResponse>>(`/catalog/products/${id}`, body).then((r) => r.data.data),
  deleteProduct: (id: string) => http.delete(`/catalog/products/${id}`),

  listCategories: () =>
    http.get<ApiEnvelope<CategoryResponse[]>>("/catalog/categories").then((r) => r.data.data),
  getCategory: (id: string) =>
    http.get<ApiEnvelope<CategoryResponse>>(`/catalog/categories/${id}`).then((r) => r.data.data),
  categoryChildren: (id: string) =>
    http.get<ApiEnvelope<CategoryResponse[]>>(`/catalog/categories/${id}/children`).then((r) => r.data.data),
  categoryAttributes: (id: string) =>
    http.get<ApiEnvelope<AttributeDefinitionResponse[]>>(`/catalog/categories/${id}/attributes`).then((r) => r.data.data),
  createCategory: (body: { name: string; slug: string; description?: string; parentId?: string }) =>
    http.post<ApiEnvelope<CategoryResponse>>("/catalog/categories", body).then((r) => r.data.data),
};
