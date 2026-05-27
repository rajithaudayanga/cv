"use client";

import Link from "next/link";

import { useAdminAuth } from "@/components/admin/AdminAuthProvider";

export default function AdminDashboardPage() {
  const { user } = useAdminAuth();

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-brand-accent/50 bg-brand-secondary/40 p-6">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand">Dashboard</p>
        <h1 className="mt-3 text-3xl font-bold text-brand-text">CV publishing workspace</h1>
        <p className="mt-3 max-w-2xl text-brand-muted">
          Signed in as {user?.email}. Draft edits are isolated until you explicitly publish them to the public CV.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <Link href="/admin/content" className="rounded-3xl border border-brand-accent/50 bg-brand-secondary/40 p-6 transition-colors hover:border-brand">
          <h2 className="text-xl font-bold text-brand-text">Edit content</h2>
          <p className="mt-2 text-sm text-brand-muted">
            Update contact details, summary, experience, education, skills, projects, and draft media references.
          </p>
        </Link>

        <Link href="/admin/media" className="rounded-3xl border border-brand-accent/50 bg-brand-secondary/40 p-6 transition-colors hover:border-brand">
          <h2 className="text-xl font-bold text-brand-text">Manage media</h2>
          <p className="mt-2 text-sm text-brand-muted">
            Upload files to S3 and assign web or print profile photos for the draft CV document.
          </p>
        </Link>
      </div>
    </div>
  );
}
