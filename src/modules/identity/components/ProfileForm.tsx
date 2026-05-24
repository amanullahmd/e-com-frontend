"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { User } from "lucide-react";
import { authApi } from "../api/authApi";
import { useAuthStore } from "../store/authStore";
import { useUser } from "../hooks/useAuth";
import { Card, CardBody } from "../../../shared/components/Card";
import { Input } from "../../../shared/components/Input";
import { Button } from "../../../shared/components/Button";
import { parseError } from "../../../shared/api/http";
import { initials } from "../../../shared/utils/format";

const schema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  phone: z.string().optional(),
});
type Form = z.infer<typeof schema>;

export function ProfileForm() {
  const user = useUser();
  const setUser = useAuthStore((s) => s.setUser);
  const qc = useQueryClient();
  const { register, handleSubmit, reset, formState: { errors, isDirty } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { firstName: "", lastName: "", phone: "" },
  });

  useEffect(() => {
    if (user) reset({ firstName: user.firstName, lastName: user.lastName, phone: user.phone ?? "" });
  }, [user, reset]);

  const upd = useMutation({
    mutationFn: (b: Form) => authApi.updateProfile({ firstName: b.firstName, lastName: b.lastName, phone: b.phone || undefined }),
    onSuccess: (me) => {
      setUser(me);
      qc.invalidateQueries({ queryKey: ["auth", "me"] });
      reset({ firstName: me.firstName, lastName: me.lastName, phone: me.phone ?? "" });
      toast.success("Profile updated");
    },
    onError: (e) => toast.error(parseError(e).message ?? "Failed to update profile"),
  });

  if (!user) return null;
  return (
    <Card>
      <CardBody>
        <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
          <User className="size-4 text-[var(--color-primary)]" /> Personal information
        </h2>

        <div className="flex items-center gap-4 pb-5 mb-5 border-b border-[var(--color-border)]">
          <div className="size-16 rounded-full bg-[var(--color-primary)] text-[var(--color-primary-fg)] flex items-center justify-center text-xl font-bold">
            {initials(user.firstName, user.lastName)}
          </div>
          <div>
            <div className="font-semibold">{user.firstName} {user.lastName}</div>
            <div className="text-sm text-[var(--color-fg-muted)]">{user.email}</div>
            <div className="flex gap-1 mt-1">
              {user.roles.map((r) => (
                <span key={r} className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[var(--color-primary-soft)] text-[var(--color-primary)]">{r}</span>
              ))}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit((v) => upd.mutate(v))} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="First name" {...register("firstName")} error={errors.firstName?.message} />
            <Input label="Last name" {...register("lastName")} error={errors.lastName?.message} />
          </div>
          <Input label="Email" value={user.email} disabled hint="Email cannot be changed yet — contact support." />
          <Input label="Phone (optional)" placeholder="+1 555 123 4567" {...register("phone")} />
          <div className="flex justify-end pt-2">
            <Button type="submit" loading={upd.isPending} disabled={!isDirty}>Save changes</Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
}
