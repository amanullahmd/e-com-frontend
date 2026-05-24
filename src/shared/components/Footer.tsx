import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--color-border)] bg-[var(--color-bg-muted)]">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-3">
            <ShoppingBag className="size-5 text-[var(--color-primary)]" /> Aloop
          </Link>
          <p className="text-sm text-[var(--color-fg-muted)]">Modern marketplace for retail and wholesale.</p>
        </div>
        <Col title="Shop">
          <Link href="/products">All products</Link>
          <Link href="/categories">Categories</Link>
          <Link href="/cart">Cart</Link>
        </Col>
        <Col title="Account">
          <Link href="/login">Sign in</Link>
          <Link href="/register">Create account</Link>
          <Link href="/orders">My orders</Link>
        </Col>
        <Col title="Business">
          <Link href="/register">Become a supplier</Link>
          <Link href="/supplier">Supplier dashboard</Link>
        </Col>
      </div>
      <div className="border-t border-[var(--color-border)] py-4 text-center text-xs text-[var(--color-fg-muted)]">
        © 2026 Aloop. All rights reserved.
      </div>
    </footer>
  );
}
function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="font-semibold text-sm mb-3">{title}</h4>
      <div className="flex flex-col gap-2 text-sm text-[var(--color-fg-muted)]">{children}</div>
    </div>
  );
}
