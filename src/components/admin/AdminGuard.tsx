"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import { hasFirebaseClientConfig } from "@/lib/firebase/env";

export function AdminGuard({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { loading, user, isAllowed, signOutAdmin } = useAdminAuth();

  useEffect(() => {
    if (!hasFirebaseClientConfig || loading) {
      return;
    }

    if (!user) {
      router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
      return;
    }

    if (!isAllowed) {
      void signOutAdmin().finally(() => {
        router.replace("/admin/login?denied=1");
      });
    }
  }, [isAllowed, loading, pathname, router, signOutAdmin, user]);

  if (!hasFirebaseClientConfig) {
    return (
      <div className="max-w-xl rounded-3xl border border-brand-accent/50 bg-brand-secondary/40 p-8 text-brand-text">
        <h1 className="text-2xl font-bold mb-3">Firebase setup required</h1>
        <p className="text-brand-muted leading-relaxed">
          Add the Firebase web config values and `NEXT_PUBLIC_ADMIN_ALLOWLIST_EMAILS` before using the admin panel.
        </p>
      </div>
    );
  }

  if (loading || !user || !isAllowed) {
    return <div className="text-brand-muted">Checking admin access...</div>;
  }

  return <>{children}</>;
}
