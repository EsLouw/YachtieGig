import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Navbar, Footer } from "@/components/layout";

export const metadata = {
  title: "Dashboard — YachtieGig",
};

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role, availability_status, position")
    .eq("id", user.id)
    .single();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pt-24">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <p className="text-sm font-semibold tracking-wide text-gold-600 uppercase">
            Yachtie Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
            Welcome{profile?.full_name ? `, ${profile.full_name}` : ""}
          </h1>
          <p className="mt-4 text-base text-slate-500">
            Your profile is live. Captains can now discover you on the crew directory
            {profile?.availability_status
              ? " — you're marked as available."
              : "."}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/crew"
              className="rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              View crew directory
            </Link>
            <Link
              href="/onboarding"
              className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-navy-900 transition hover:border-navy-600/30"
            >
              Edit profile
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
