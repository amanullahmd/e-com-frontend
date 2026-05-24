"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronsLeft, ChevronsRight, LogOut, Settings, ShoppingBag, User as UserIcon } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLogout, useUser } from "../../modules/identity/hooks/useAuth";
import { ThemeToggle } from "./ThemeToggle";
import { useUIStore } from "../store/uiStore";
import { cn } from "../utils/cn";
import { initials } from "../utils/format";

export interface NavItem { href: string; label: string; icon: LucideIcon; }

interface Props {
  title: string;
  nav: NavItem[];
  /** Path prefix used for the section's settings/profile (e.g. "/supplier" or "/admin"). */
  basePath: string;
  children: React.ReactNode;
}

export function DashboardShell({ title, nav, basePath, children }: Props) {
  const path = usePathname();
  const user = useUser();
  const logout = useLogout();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  const bottomItems: NavItem[] = [
    { href: `${basePath}/profile`, label: "Profile", icon: UserIcon },
    { href: `${basePath}/settings`, label: "Settings", icon: Settings },
  ];

  return (
    <div
      className={cn(
        "min-h-screen grid bg-[var(--color-bg-muted)] transition-[grid-template-columns] duration-200",
        sidebarCollapsed ? "grid-cols-[72px_1fr]" : "grid-cols-[260px_1fr]"
      )}
    >
      <aside className="bg-[var(--color-card)] border-r border-[var(--color-border)] flex flex-col overflow-hidden">
        <div className={cn("p-5 border-b border-[var(--color-border)]", sidebarCollapsed && "px-3")}>
          <Link href="/" className={cn("flex items-center gap-2 font-bold text-lg", sidebarCollapsed && "justify-center")}>
            <ShoppingBag className="size-6 text-[var(--color-primary)] shrink-0" />
            {!sidebarCollapsed && <span>Aloop</span>}
          </Link>
          {!sidebarCollapsed && (
            <p className="text-xs text-[var(--color-fg-muted)] uppercase tracking-wider mt-3 font-semibold">{title}</p>
          )}
        </div>

        <nav className={cn("flex-1 p-3 space-y-1 overflow-y-auto", sidebarCollapsed && "px-2")}>
          {nav.map((n) => (
            <NavLink key={n.href} item={n} active={isActive(path, n.href)} collapsed={sidebarCollapsed} />
          ))}
          <div className="h-px bg-[var(--color-border)] my-3" />
          {bottomItems.map((n) => (
            <NavLink key={n.href} item={n} active={isActive(path, n.href)} collapsed={sidebarCollapsed} />
          ))}
        </nav>

        {user && (
          <div className={cn("p-3 border-t border-[var(--color-border)]", sidebarCollapsed && "px-2")}>
            <div className={cn("flex items-center gap-3 p-2", sidebarCollapsed && "p-1 justify-center")}>
              <div className="size-9 rounded-full bg-[var(--color-primary)] text-[var(--color-primary-fg)] flex items-center justify-center text-xs font-bold shrink-0">
                {initials(user.firstName, user.lastName)}
              </div>
              {!sidebarCollapsed && (
                <>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">{user.firstName} {user.lastName}</div>
                    <div className="text-xs text-[var(--color-fg-muted)] truncate">{user.email}</div>
                  </div>
                  <button
                    onClick={logout}
                    aria-label="Sign out"
                    title="Sign out"
                    className="p-1.5 rounded-md hover:bg-[var(--color-bg-muted)] text-[var(--color-fg-muted)] hover:text-[var(--color-danger)]"
                  >
                    <LogOut className="size-4" />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </aside>

      <main className="overflow-x-hidden min-w-0">
        <div className="flex items-center justify-between gap-2 px-6 py-3 border-b border-[var(--color-border)] bg-[var(--color-card)]/60 backdrop-blur sticky top-0 z-10">
          <button
            onClick={toggleSidebar}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="p-2 rounded-md hover:bg-[var(--color-bg-muted)] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
          >
            {sidebarCollapsed ? <ChevronsRight className="size-4" /> : <ChevronsLeft className="size-4" />}
          </button>
          <div className="flex items-center gap-2">
            <Link href="/" className="text-sm text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] px-2">← Storefront</Link>
            <ThemeToggle />
          </div>
        </div>
        <div className="p-6 lg:p-8 max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

function NavLink({ item, active, collapsed }: { item: NavItem; active: boolean; collapsed: boolean }) {
  return (
    <Link
      href={item.href}
      title={collapsed ? item.label : undefined}
      className={cn(
        "flex items-center gap-3 rounded-md text-sm font-medium transition",
        collapsed ? "justify-center h-10 w-12 mx-auto" : "px-3 py-2",
        active
          ? "bg-[var(--color-primary)]/12 text-[var(--color-primary)]"
          : "text-[var(--color-fg-muted)] hover:bg-[var(--color-bg-muted)] hover:text-[var(--color-fg)]"
      )}
    >
      <item.icon className="size-4 shrink-0" />
      {!collapsed && <span>{item.label}</span>}
    </Link>
  );
}
