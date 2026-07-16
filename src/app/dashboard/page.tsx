import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Navbar, Footer } from "@/components/layout";
import { CaptainGigsList, CrewApplicationsList } from "@/components/gigs";
import { fetchCaptainGigs, fetchCrewApplications } from "@/lib/gig-queries";

export const metadata = {
  title: "Activity Hub — YachtieGig",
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

  const pendingApplicants = captainGigs.reduce(
    (total, gig) => total + gig.applications.filter((a) => a.status === "pending").length,
    0,
  );

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pt-24">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
          {/* Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold tracking-wide text-gold-600 uppercase">
              Activity Hub
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
              Welcome{profile.full_name ? `, ${profile.full_name}` : ""}
            </h1>
            <p className="mt-2 text-base text-slate-500">
              {isCaptain
                ? pendingApplicants > 0
                  ? `You have ${pendingApplicants} crew application${pendingApplicants === 1 ? "" : "s"} awaiting review.`
                  : "Post gigs and review crew applications from one place."
                : "Track your job applications and manage your professional profile."}
            </p>

            {!isCaptain && (
              <Link
                href={`/crew/${user.id}`}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-900 transition hover:bg-gold-400"
              >
                View &amp; Edit My Profile
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M7.5 5l5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            )}
          </div>

          {/* Main activity */}
          <section className="mt-8">
            <h2 className="text-lg font-semibold text-navy-900">
              {isCaptain ? "My Active Gigs & Applicants" : "Job Application Status"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {isCaptain
                ? "Review crew who have applied to your posted gigs."
                : "Pending, accepted, and declined applications at a glance."}
            </p>
            <div className="mt-5">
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
