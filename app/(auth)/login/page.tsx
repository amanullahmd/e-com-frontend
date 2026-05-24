import { LoginForm } from "../../../src/modules/identity/components/LoginForm";

export const metadata = { title: "Sign in · Aloop" };

export default function LoginPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Welcome back</h1>
      <p className="text-[var(--color-fg-muted)] mb-8">Sign in to your account to continue.</p>
      <LoginForm />
    </div>
  );
}
