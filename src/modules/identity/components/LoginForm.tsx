"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "../../../shared/components/Button";
import { Input } from "../../../shared/components/Input";
import { useLogin } from "../hooks/useAuth";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "At least 8 characters"),
});
type Form = z.infer<typeof schema>;

export function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<Form>({ resolver: zodResolver(schema) });
  const login = useLogin();
  return (
    <form onSubmit={handleSubmit((v) => login.mutate(v))} className="flex flex-col gap-4">
      <Input label="Email" type="email" autoComplete="email" placeholder="you@example.com"
        {...register("email")} error={errors.email?.message} />
      <Input label="Password" type="password" autoComplete="current-password" placeholder="••••••••"
        {...register("password")} error={errors.password?.message} />
      <div className="flex items-center justify-end">
        <Link href="/forgot" className="text-sm text-[var(--color-primary)] hover:underline">
          Forgot password?
        </Link>
      </div>
      <Button type="submit" size="lg" loading={login.isPending}>Sign in</Button>
      <p className="text-sm text-center text-[var(--color-fg-muted)]">
        New here?{" "}
        <Link href="/register" className="text-[var(--color-primary)] font-medium hover:underline">
          Create an account
        </Link>
      </p>
    </form>
  );
}
