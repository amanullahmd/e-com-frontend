"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { KeyRound } from "lucide-react";
import { authApi } from "../api/authApi";
import { Card, CardBody } from "../../../shared/components/Card";
import { Input } from "../../../shared/components/Input";
import { Button } from "../../../shared/components/Button";
import { parseError } from "../../../shared/api/http";

const schema = z.object({
  currentPassword: z.string().min(1, "Required"),
  newPassword: z.string().min(8, "At least 8 characters"),
  confirm: z.string(),
}).refine((d) => d.newPassword === d.confirm, {
  message: "Passwords don't match", path: ["confirm"],
});
type Form = z.infer<typeof schema>;

export function PasswordForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Form>({ resolver: zodResolver(schema) });
  const change = useMutation({
    mutationFn: (b: Form) => authApi.changePassword({ currentPassword: b.currentPassword, newPassword: b.newPassword }),
    onSuccess: () => {
      reset();
      toast.success("Password updated");
    },
    onError: (e) => toast.error(parseError(e).message ?? "Could not change password"),
  });
  return (
    <Card>
      <CardBody>
        <h2 className="text-lg font-semibold flex items-center gap-2 mb-1">
          <KeyRound className="size-4 text-[var(--color-primary)]" /> Change password
        </h2>
        <p className="text-sm text-[var(--color-fg-muted)] mb-4">Use at least 8 characters with a mix of letters and numbers.</p>
        <form onSubmit={handleSubmit((v) => change.mutate(v))} className="space-y-3">
          <Input label="Current password" type="password" autoComplete="current-password" {...register("currentPassword")} error={errors.currentPassword?.message} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="New password" type="password" autoComplete="new-password" {...register("newPassword")} error={errors.newPassword?.message} />
            <Input label="Confirm new password" type="password" autoComplete="new-password" {...register("confirm")} error={errors.confirm?.message} />
          </div>
          <div className="flex justify-end pt-2">
            <Button type="submit" loading={change.isPending}>Update password</Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
}
