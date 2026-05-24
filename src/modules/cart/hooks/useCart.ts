"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { cartApi } from "../api/cartApi";
import { parseError } from "../../../shared/api/http";
import { useAuthStore } from "../../identity/store/authStore";

export const useCart = () => {
  const user = useAuthStore((s) => s.user);
  return useQuery({
    enabled: !!user,
    queryKey: ["cart"],
    queryFn: () => cartApi.get(),
  });
};

export function useAddToCart() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: cartApi.add,
    onSuccess: (data) => {
      qc.setQueryData(["cart"], data);
      toast.success("Added to cart");
    },
    onError: (e) => toast.error(parseError(e).message ?? "Failed"),
  });
}

export function useUpdateCartItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ itemId, quantity }: { itemId: string; quantity: number }) =>
      cartApi.update(itemId, { quantity }),
    onSuccess: (data) => qc.setQueryData(["cart"], data),
    onError: (e) => toast.error(parseError(e).message ?? "Failed"),
  });
}

export function useRemoveCartItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (itemId: string) => cartApi.remove(itemId),
    onSuccess: (data) => {
      qc.setQueryData(["cart"], data);
      toast.success("Item removed");
    },
    onError: (e) => toast.error(parseError(e).message ?? "Failed"),
  });
}

export function useClearCart() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: cartApi.clear,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Cart cleared");
    },
  });
}
