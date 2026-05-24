import { RegisterForm } from "../../../src/modules/identity/components/RegisterForm";

export const metadata = { title: "Create account · Aloop" };

export default function RegisterPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Create your account</h1>
      <p className="text-[var(--color-fg-muted)] mb-8">Join thousands of shoppers and businesses.</p>
      <RegisterForm />
    </div>
  );
}
