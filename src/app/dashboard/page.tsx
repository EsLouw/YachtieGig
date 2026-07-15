import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Navbar, Footer } from "@/components/layout";
import { CaptainGigsList, CrewApplicationsList } from "@/components/gigs";
import { fetchCaptainGigs, fetchCrewApplications } from "@/lib/gig-queries";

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
    .select("full_name, role, availability_status")
    .eq("id", user.id)
    .single();

  if (!profile) {
    redirect("/login");
  }

  const isCaptain = profile.role === "captain";

  const crewApplications = isCaptain
    ? []
    : await fetchCrewApplications(user.id);

  const captainGigs = isCaptain ? await fetchCaptainGigs(user.id) : [];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pt-24">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold tracking-wide text-gold-600 uppercase">
                {isCaptain ? "Captain Dashboard" : "Yachtie Dashboard"}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
                Welcome{profile.full_name ? `, ${profile.full_name}` : ""}
              </h1>
              <p className="mt-2 text-base text-slate-500">
                {isCaptain
                  ? "Manage your gigs and review crew applications."
                  : profile.availability_status
                    ? "You're marked as available — captains can find you on the directory."
                    : "Browse gigs and track your applications below."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {isCaptain ? (
                <>
                  <Link
                    href="/gigs/new"
                    className="rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
                  >
                    Post a gig
                  </Link>
                  <Link
                    href="/crew"
                    className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-navy-600/30"
                  >
                    Find crew
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/gigs"
                    className="rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
                  >
                    Browse gigs
                  </Link>
                  <Link
                    href="/onboarding"
                    className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-navy-600/30"
                  >
                    Edit profile
                  </Link>
                </>
              )}
            </div>
          </div>

          <section className="mt-10">
            <h2 className="text-lg font-semibold text-navy-900">
              {isCaptain ? "My Active Gigs" : "Gigs You Applied To"}
            </h2>
            <div className="mt-4">
              {isCaptain ? (
                <CaptainGigsList gigs={captainGigs} />
              ) : (
                <CrewApplicationsList applications={crewApplications} />
              )}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
