import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Navbar, Footer, BackToDashboard } from "@/components/layout";
import { GigCard, GigFiltersBar, GigsEmptyState } from "@/components/gigs";
import { parseGigFilters } from "@/lib/gigs";
import { fetchOpenGigs } from "@/lib/gig-queries";

export const metadata = {
  title: "Job Board — YachtieGig",
  description: "Browse and apply to yacht day-work gigs posted by captains.",
};

interface GigsPageProps {
  searchParams: Promise<{ position?: string }>;
}

function FiltersSkeleton() {
  return <div className="h-24 animate-pulse rounded-2xl border border-slate-200 bg-white" />;
}

export default async function GigsPage({ searchParams }: GigsPageProps) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role !== "crew") {
    redirect("/dashboard");
  }

  const params = await searchParams;
  const filters = parseGigFilters(params);
  const gigs = await fetchOpenGigs(filters, user.id);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pt-20 sm:pt-24">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <BackToDashboard className="mb-6" />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold tracking-wide text-gold-600 uppercase">
                  Job Board
                </p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                  Find Your Next Gig
                </h1>
                <p className="mt-3 max-w-2xl text-base text-slate-500">
                  Browse active day-work and multi-day gigs posted by captains. Apply
                  instantly with one click.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Suspense fallback={<FiltersSkeleton />}>
            <GigFiltersBar position={filters.position} />
          </Suspense>

          <p className="mt-6 text-sm text-slate-500">
            {gigs.length === 0 ? (
              "No open gigs"
            ) : (
              <>
                <span className="font-semibold text-navy-900">{gigs.length}</span>
                {gigs.length === 1 ? " gig available" : " gigs available"}
              </>
            )}
          </p>

          {gigs.length === 0 ? (
            <div className="mt-8">
              <GigsEmptyState />
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {gigs.map((gig) => (
                <GigCard key={gig.id} gig={gig} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
