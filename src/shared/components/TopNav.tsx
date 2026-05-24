"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, LayoutDashboard, LogOut, Menu, Search, ShoppingBag, ShoppingCart, User } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useState } from "react";
import { useUser, useLogout } from "../../modules/identity/hooks/useAuth";
import { useCart } from "../../modules/cart/hooks/useCart";
import { Button } from "./Button";
import { ThemeToggle } from "./ThemeToggle";
import { initials } from "../utils/format";

export function TopNav() {
  const user = useUser();
  const logout = useLogout();
  const router = useRouter();
  const cart = useCart();
  const [q, setQ] = useState("");
  const count = cart.data?.items.reduce((a, i) => a + i.quantity, 0) ?? 0;
  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) router.push(`/products?search=${encodeURIComponent(q)}`);
  };
  return (
    <header className="sticky top-0 z-30 bg-[var(--color-card)]/80 backdrop-blur border-b border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto flex items-center gap-4 px-4 sm:px-6 h-16">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg shrink-0">
          <ShoppingBag className="size-6 text-[var(--color-primary)]" />
          <span>Aloop</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1 ml-2">
          <Link href="/products" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-[var(--color-bg-muted)]">All Products</Link>
          <Link href="/categories" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-[var(--color-bg-muted)]">Categories</Link>
        </nav>
        <form onSubmit={onSearch} className="flex-1 max-w-xl mx-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[var(--color-fg-muted)]" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products, brands, categories…"
            className="w-full h-10 pl-9 pr-3 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-muted)] text-sm focus:bg-[var(--color-card)] focus:border-[var(--color-primary)] focus:outline-none"
          />
        </form>
        <div className="flex items-center gap-1">
          {user && <DashboardButton roles={user.roles} />}
          <ThemeToggle />
          {user && (
            <Link href="/notifications" aria-label="Notifications" className="p-2 rounded-md hover:bg-[var(--color-bg-muted)] relative">
              <Bell className="size-5" />
            </Link>
          )}
          <Link href="/cart" aria-label="Cart" className="p-2 rounded-md hover:bg-[var(--color-bg-muted)] relative">
            <ShoppingCart className="size-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[var(--color-primary)] text-[var(--color-primary-fg)] text-[10px] font-bold rounded-full size-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
          {user ? (
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-[var(--color-bg-muted)]">
                  <div className="size-8 rounded-full bg-[var(--color-primary)] text-[var(--color-primary-fg)] flex items-center justify-center text-xs font-bold">
                    {initials(user.firstName, user.lastName)}
                  </div>
                </button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content sideOffset={8} align="end"
                  className="z-50 min-w-[220px] rounded-md border border-[var(--color-border)] bg-[var(--color-card)] shadow-[var(--shadow-lift)] p-1 animate-fade-in">
                  <div className="px-3 py-2 border-b border-[var(--color-border)] mb-1">
                    <div className="font-medium text-sm truncate">{user.firstName} {user.lastName}</div>
                    <div className="text-xs text-[var(--color-fg-muted)] truncate">{user.email}</div>
                    <div className="flex gap-1 mt-1.5">
                      {user.roles.map((r) => (
                        <span key={r} className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-primary)]/15 text-[var(--color-primary)] font-medium">{r}</span>
                      ))}
                    </div>
                  </div>
                  <Item onSelect={() => router.push("/account")} icon={<User className="size-4" />}>My account</Item>
                  <Item onSelect={() => router.push("/orders")} icon={<ShoppingBag className="size-4" />}>My orders</Item>
                  {user.roles.includes("SUPPLIER") && (
                    <Item onSelect={() => router.push("/supplier")} icon={<Menu className="size-4" />}>Supplier dashboard</Item>
                  )}
                  {user.roles.includes("ADMIN") && (
                    <Item onSelect={() => router.push("/admin")} icon={<Menu className="size-4" />}>Admin console</Item>
                  )}
                  <DropdownMenu.Separator className="h-px bg-[var(--color-border)] my-1" />
                  <Item onSelect={logout} icon={<LogOut className="size-4" />}>Sign out</Item>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          ) : (
            <div className="flex items-center gap-2 ml-2">
              <Link href="/login"><Button variant="ghost" size="sm">Sign in</Button></Link>
              <Link href="/register"><Button size="sm">Sign up</Button></Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function Item({ children, icon, onSelect }: { children: React.ReactNode; icon: React.ReactNode; onSelect: () => void }) {
  return (
    <DropdownMenu.Item
      onSelect={onSelect}
      className="flex items-center gap-2 px-3 py-2 rounded-md text-sm cursor-pointer outline-none hover:bg-[var(--color-bg-muted)]"
    >
      {icon}{children}
    </DropdownMenu.Item>
  );
}

function DashboardButton({ roles }: { roles: string[] }) {
  const href = roles.includes("ADMIN")
    ? "/admin"
    : roles.includes("SUPPLIER")
    ? "/supplier"
    : "/account";
  const label = roles.includes("ADMIN")
    ? "Admin"
    : roles.includes("SUPPLIER")
    ? "Supplier"
    : "Account";
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 h-9 px-3 mr-1 rounded-md text-sm font-medium bg-[var(--color-primary-soft)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-primary-fg)] transition"
    >
      <LayoutDashboard className="size-4" />
      <span className="hidden sm:inline">{label}</span>
    </Link>
  );
}
