"use client";

import { useEffect, useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import { getFirebaseClientServices } from "@/lib/firebase/client";
import { hasFirebaseClientConfig } from "@/lib/firebase/env";

interface AdminLoginFormProps {
  denied: boolean;
  nextHref: string;
}

export function AdminLoginForm({ denied, nextHref }: AdminLoginFormProps) {
  const router = useRouter();
  const { isAllowed, loading, user, signOutAdmin } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (loading) {
      return;
    }

    if (user && isAllowed) {
      router.replace(nextHref);
      return;
    }

    if (user && !isAllowed) {
      setError("This Firebase account is signed in, but the email is not on the admin allowlist.");
      void signOutAdmin();
    }
  }, [isAllowed, loading, nextHref, router, signOutAdmin, user]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const { auth } = getFirebaseClientServices();
      await signInWithEmailAndPassword(auth, email, password);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Failed to sign in.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!hasFirebaseClientConfig) {
    return (
      <div className="mx-auto flex min-h-screen max-w-5xl items-center px-6 py-16">
        <div className="w-full rounded-[2rem] border border-brand-accent/50 bg-brand-secondary/40 p-10">
          <h1 className="text-3xl font-bold text-brand-text">Configure Firebase first</h1>
          <p className="mt-4 max-w-2xl text-brand-muted">
            Add the Firebase web config values, enable Firebase Authentication email/password sign-in, and set
            `NEXT_PUBLIC_ADMIN_ALLOWLIST_EMAILS` before using `/admin`.
          </p>
          <Link href="/" className="mt-8 inline-flex text-sm font-semibold text-brand">
            Return to public CV
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl items-center px-6 py-16">
      <div className="grid w-full gap-10 rounded-[2rem] border border-brand-accent/50 bg-brand-secondary/40 p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand">Firebase Admin</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight text-brand-text">Manage the live CV from one draft workflow.</h1>
          <p className="mt-5 max-w-xl text-brand-muted">
            Sign in with a Firebase email/password account. Access is still blocked unless the email is present in the app allowlist.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-[2rem] border border-brand-accent/50 bg-brand-bg/60 p-8">
          <h2 className="text-2xl font-bold text-brand-text">Admin sign in</h2>
          <p className="mt-2 text-sm text-brand-muted">Use a Firebase Authentication account that is explicitly allowlisted.</p>

          {denied ? <p className="mt-4 text-sm text-red-300">Signed in, but the email is not allowed to access the admin panel.</p> : null}
          {error ? <p className="mt-4 text-sm text-red-300">{error}</p> : null}

          <div className="mt-6 space-y-4">
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" className="w-full rounded-2xl border border-brand-accent/50 bg-brand-bg/70 px-4 py-3 text-brand-text outline-none focus:border-brand" />
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" className="w-full rounded-2xl border border-brand-accent/50 bg-brand-bg/70 px-4 py-3 text-brand-text outline-none focus:border-brand" />
          </div>

          <button type="submit" disabled={submitting} className="mt-6 w-full rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
            {submitting ? "Signing in..." : "Sign in"}
          </button>

          <Link href="/" className="mt-4 block text-center text-sm text-brand-muted hover:text-brand-text">
            Back to public CV
          </Link>
        </form>
      </div>
    </div>
  );
}
