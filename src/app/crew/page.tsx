import { Suspense } from "react";
import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";
import { CrewCard, CrewEmptyState, CrewFiltersBar } from "@/components/crew";
import { parseCrewFilters } from "@/lib/crew";
import { fetchCrewProfiles } from "@/lib/crew-queries";

export const metadata = {
  title: "Find Crew — YachtieGig",
  description:
    "Browse verified yacht crew available for day work. Filter by position, availability, and daily rate.",
};

interface CrewPageProps {
  searchParams: Promise<{ position?: string; availability?: string }>;
}

function FiltersSkeleton() {
  return (
    <div className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-white" />
  );
}

export default async function CrewPage({ searchParams }: CrewPageProps) {
  const params = await searchParams;
  const filters = parseCrewFilters(params);
  const crew = await fetchCrewProfiles(filters);

  const availableCount = crew.filter((p) => p.availability_status).length;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pt-20 sm:pt-24">
        {/* Page header */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold tracking-wide text-gold-600 uppercase">
                  Crew Directory
                </p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                  Find Premium Yacht Crew
                </h1>
                <p className="mt-3 max-w-2xl text-base text-slate-500">
                  Discover verified crew available for day work. Filter by position and
                  availability to find the right yachtie for your next gig.
                </p>
              </div>
              <Link
                href="/signup?role=crew"
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-navy-700/20 bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
              >
                List your profile
              </Link>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Filters */}
          <Suspense fallback={<FiltersSkeleton />}>
            <CrewFiltersBar
              position={filters.position}
              availability={filters.availability}
            />
          </Suspense>

          {/* Results summary */}
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              {crew.length === 0 ? (
                "No crew found"
              ) : (
                <>
                  <span className="font-semibold text-navy-900">{crew.length}</span>
                  {crew.length === 1 ? " crew member" : " crew members"}
                  {availableCount > 0 && (
                    <>
                      {" "}
                      ·{" "}
                      <span className="font-semibold text-emerald-600">
                        {availableCount} available now
                      </span>
                    </>
                  )}
                </>
              )}
            </p>
          </div>

          {/* Grid or empty state */}
          {crew.length === 0 ? (
            <div className="mt-8">
              <CrewEmptyState filters={filters} />
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {crew.map((profile) => (
                <CrewCard key={profile.id} profile={profile} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
