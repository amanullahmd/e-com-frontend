"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { companyApi, type CreateCompanyRequest } from "../api/companyApi";
import { parseError } from "../../../shared/api/http";

export const useMyCompanies = () =>
  useQuery({ queryKey: ["company", "mine"], queryFn: () => companyApi.mine() });

export function useCreateCompany() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (b: CreateCompanyRequest) => companyApi.create(b),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["company", "mine"] });
      toast.success("Company submitted for verification");
    },
    onError: (e) => toast.error(parseError(e).message ?? "Failed"),
  });
}
