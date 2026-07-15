import { SignupForm } from "@/components/auth/SignupForm";
import type { UserRole } from "@/types";

export const metadata = {
  title: "Sign up — YachtieGig",
};

interface SignupPageProps {
  searchParams: Promise<{ role?: string }>;
}

export default async function SignupPage({ searchParams }: SignupPageProps) {
  const params = await searchParams;
  const initialRole: UserRole = params.role === "captain" ? "captain" : "crew";

  return <SignupForm initialRole={initialRole} />;
}
