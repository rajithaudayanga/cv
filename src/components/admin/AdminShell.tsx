"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { AdminGuard } from "@/components/admin/AdminGuard";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/content", label: "Content" },
  { href: "/admin/media", label: "Media" },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { signOutAdmin, user } = useAdminAuth();
  const isLoginPage = pathname === "/admin/login";

  if (isLoginPage) {
    return <div className="min-h-screen bg-brand-bg">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text">
      <AdminGuard>
        <div className="mx-auto flex min-h-screen max-w-7xl gap-8 px-6 py-10">
          <aside className="hidden w-64 shrink-0 rounded-3xl border border-brand-accent/50 bg-brand-secondary/40 p-6 lg:block">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand">CV Admin</p>
              <p className="mt-3 text-sm text-brand-muted">{user?.email}</p>
            </div>

            <nav className="space-y-2">
              {links.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                      active ? "bg-brand text-white" : "text-brand-muted hover:bg-brand-accent/30 hover:text-brand-text"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-10 space-y-3">
              <Link href="/" className="block text-sm text-brand-muted hover:text-brand-text">
                View public CV
              </Link>
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="text-sm text-brand-muted hover:text-brand-text"
              >
                Sign out
              </button>
            </div>
          </aside>

          <div className="flex-1">
            <div className="mb-8 flex items-center justify-between rounded-3xl border border-brand-accent/50 bg-brand-secondary/40 px-6 py-4 lg:hidden">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand">CV Admin</p>
                <p className="mt-1 text-sm text-brand-muted">{user?.email}</p>
              </div>
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="rounded-full border border-brand-accent px-4 py-2 text-xs font-semibold text-brand-muted"
              >
                Sign out
              </button>
            </div>

            <main>{children}</main>
          </div>
        </div>
      </AdminGuard>
    </div>
  );
}
