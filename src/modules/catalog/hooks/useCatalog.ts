"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { catalogApi } from "../api/catalogApi";
import { parseError } from "../../../shared/api/http";
import type { CreateProductRequest, ProductQuery, UpdateProductRequest } from "../types";

export const useProducts = (q: ProductQuery = {}, opts: { enabled?: boolean } = {}) =>
  useQuery({
    enabled: opts.enabled ?? true,
    queryKey: ["catalog", "products", q],
    queryFn: () => catalogApi.listProducts(q),
  });

export const useProduct = (id?: string) =>
  useQuery({ enabled: !!id, queryKey: ["catalog", "product", id], queryFn: () => catalogApi.getProduct(id!) });

export const useCategories = () =>
  useQuery({ queryKey: ["catalog", "categories"], queryFn: () => catalogApi.listCategories() });

export const useCategoryAttributes = (id?: string) =>
  useQuery({ enabled: !!id, queryKey: ["catalog", "category", id, "attrs"], queryFn: () => catalogApi.categoryAttributes(id!) });

export function useCreateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (b: CreateProductRequest) => catalogApi.createProduct(b),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["catalog", "products"] });
      toast.success("Product created");
    },
    onError: (e) => toast.error(parseError(e).message ?? "Failed"),
  });
}

export function useUpdateProduct(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (b: UpdateProductRequest) => catalogApi.updateProduct(id, b),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["catalog", "products"] });
      qc.invalidateQueries({ queryKey: ["catalog", "product", id] });
      toast.success("Product updated");
    },
    onError: (e) => toast.error(parseError(e).message ?? "Failed"),
  });
}

export function useDeleteProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => catalogApi.deleteProduct(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["catalog", "products"] });
      toast.success("Deleted");
    },
    onError: (e) => toast.error(parseError(e).message ?? "Failed"),
  });
}

export function useCreateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: catalogApi.createCategory,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["catalog", "categories"] });
      toast.success("Category created");
    },
    onError: (e) => toast.error(parseError(e).message ?? "Failed"),
  });
}
