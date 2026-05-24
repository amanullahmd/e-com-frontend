"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { orderApi } from "../api/orderApi";
import { parseError } from "../../../shared/api/http";
import { useAuthStore } from "../../identity/store/authStore";
import type { OrderStatus, PlaceOrderRequest } from "../types";

export const useMyOrders = (page = 0, size = 10) => {
  const user = useAuthStore((s) => s.user);
  return useQuery({
    enabled: !!user,
    queryKey: ["orders", "me", user?.id, page, size],
    queryFn: () => orderApi.mine(page, size),
  });
};

export const useOrder = (id?: string) =>
  useQuery({ enabled: !!id, queryKey: ["orders", id], queryFn: () => orderApi.get(id!) });

export function usePlaceOrder() {
  const qc = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: (b: PlaceOrderRequest) => orderApi.place(b),
    onSuccess: (o) => {
      qc.invalidateQueries({ queryKey: ["cart"] });
      qc.invalidateQueries({ queryKey: ["orders"] });
      toast.success(`Order ${o.orderNumber} placed!`);
      router.push(`/orders/${o.id}`);
    },
    onError: (e) => toast.error(parseError(e).message ?? "Could not place order"),
  });
}

export function useUpdateOrderStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      orderApi.updateStatus(id, { status }),
    onSuccess: (_, v) => {
      qc.invalidateQueries({ queryKey: ["orders"] });
      qc.invalidateQueries({ queryKey: ["orders", v.id] });
      toast.success("Status updated");
    },
    onError: (e) => toast.error(parseError(e).message ?? "Failed"),
  });
}
