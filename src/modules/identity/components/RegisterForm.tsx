"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "../../../shared/components/Button";
import { Input } from "../../../shared/components/Input";
import { useRegister } from "../hooks/useAuth";

const schema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Min 8 characters"),
  role: z.enum(["CUSTOMER", "SUPPLIER"]),
});
type Form = z.infer<typeof schema>;

export function RegisterForm() {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { role: "CUSTOMER" },
  });
  const reg = useRegister();
  const role = watch("role");
  return (
    <form onSubmit={handleSubmit((v) => reg.mutate(v))} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <Input label="First name" {...register("firstName")} error={errors.firstName?.message} />
        <Input label="Last name" {...register("lastName")} error={errors.lastName?.message} />
      </div>
      <Input label="Email" type="email" {...register("email")} error={errors.email?.message} />
      <Input label="Password" type="password" {...register("password")} error={errors.password?.message} />
      <div>
        <label className="text-sm font-medium block mb-2">Account type</label>
        <div className="grid grid-cols-2 gap-2">
          {(["CUSTOMER", "SUPPLIER"] as const).map((r) => (
            <button
              type="button"
              key={r}
              onClick={() => setValue("role", r)}
              className={`p-3 rounded-md border text-sm font-medium transition-all ${
                role === r
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)]/8 text-[var(--color-primary)]"
                  : "border-[var(--color-border)] hover:border-[var(--color-border-strong)]"
              }`}
            >
              {r === "CUSTOMER" ? "🛍️ Shopper" : "🏭 Wholesaler"}
            </button>
          ))}
        </div>
      </div>
      <Button type="submit" size="lg" loading={reg.isPending}>Create account</Button>
      <p className="text-sm text-center text-[var(--color-fg-muted)]">
        Already have an account?{" "}
        <Link href="/login" className="text-[var(--color-primary)] font-medium hover:underline">Sign in</Link>
      </p>
    </form>
  );
}
