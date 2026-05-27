import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

interface AdminLoginPageProps {
  searchParams?: Promise<{
    denied?: string;
    next?: string;
  }>;
}

export default async function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;

  return (
    <AdminLoginForm
      denied={resolvedSearchParams?.denied === "1"}
      nextHref={resolvedSearchParams?.next || "/admin"}
    />
  );
}
