"use client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Building2, ShieldCheck } from "lucide-react";
import { useCreateCompany, useMyCompanies } from "../../../../src/modules/company/hooks/useCompany";
import { Card, CardBody } from "../../../../src/shared/components/Card";
import { Input } from "../../../../src/shared/components/Input";
import { Button } from "../../../../src/shared/components/Button";

const schema = z.object({
  name: z.string().min(2, "Required"),
  vatNumber: z.string().optional(),
  addressLine1: z.string().optional(),
  city: z.string().optional(),
  country: z.string().length(2, "ISO-2 country code").optional().or(z.literal("")),
});
type Form = z.infer<typeof schema>;

export default function OnboardingPage() {
  const router = useRouter();
  const create = useCreateCompany();
  const { data } = useMyCompanies();
  const existing = (data ?? [])[0];
  const { register, handleSubmit, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
  });

  const submit = (v: Form) => {
    create.mutate(
      {
        name: v.name,
        vatNumber: v.vatNumber || undefined,
        addressLine1: v.addressLine1 || undefined,
        city: v.city || undefined,
        country: v.country || undefined,
      },
      { onSuccess: () => router.push("/supplier") }
    );
  };

  if (existing) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Verification</h1>
        <Card>
          <CardBody className="text-center py-12">
            <ShieldCheck className="size-12 text-[var(--color-primary)] mx-auto mb-3" />
            <h2 className="text-lg font-semibold">{existing.name}</h2>
            <p className="text-sm text-[var(--color-fg-muted)] mt-1">Status: <span className="font-medium text-[var(--color-fg)]">{existing.approved ? "APPROVED" : "PENDING APPROVAL"}</span></p>
            <Button className="mt-6" onClick={() => router.push("/supplier")}>Back to dashboard</Button>
          </CardBody>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Business verification</h1>
        <p className="text-[var(--color-fg-muted)] mt-1">Tell us about your business. We&apos;ll review and approve within 1-2 business days.</p>
      </div>
      <Card>
        <CardBody>
          <form onSubmit={handleSubmit(submit)} className="space-y-4">
            <Input label="Company name" placeholder="Acme Trading Co." {...register("name")} error={errors.name?.message} />
            <Input label="VAT / Tax ID (optional)" placeholder="DE123456789" {...register("vatNumber")} />
            <Input label="Address line 1 (optional)" {...register("addressLine1")} />
            <div className="grid grid-cols-2 gap-3">
              <Input label="City" {...register("city")} />
              <Input label="Country (ISO-2)" placeholder="US" {...register("country")} error={errors.country?.message} />
            </div>
            <div className="flex items-start gap-2 rounded-md bg-[var(--color-bg-muted)] p-3 text-xs text-[var(--color-fg-muted)]">
              <Building2 className="size-4 text-[var(--color-primary)] mt-0.5 shrink-0" />
              <span>By submitting, you confirm the information is accurate. Once approved, you can publish products immediately.</span>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => router.push("/supplier")}>Cancel</Button>
              <Button type="submit" loading={create.isPending}>Submit for review</Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
