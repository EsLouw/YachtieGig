import Link from "next/link";
import { getActiveFilterLabel, type CrewFilters } from "@/lib/crew";

interface CrewEmptyStateProps {
  filters: CrewFilters;
}

export function CrewEmptyState({ filters }: CrewEmptyStateProps) {
  const activeFilter = getActiveFilterLabel(filters);
  const hasFilters = activeFilter !== null;

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-navy-900/5">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-8 w-8 text-navy-600"
          aria-hidden="true"
        >
          <path
            d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h3 className="mt-6 text-lg font-semibold text-navy-900">
        {hasFilters ? "No crew match your filters" : "No crew listed yet"}
      </h3>

      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
        {hasFilters ? (
          <>
            No available crew found
            {activeFilter ? ` for ${activeFilter}` : ""}. Try adjusting your filters
            or check back soon as new yachties join the platform.
          </>
        ) : (
          "Crew profiles will appear here as yachties complete their listings. Be the first to join the directory."
        )}
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {hasFilters && (
          <Link
            href="/crew"
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-navy-600/30"
          >
            Clear all filters
          </Link>
        )}
        <Link
          href="/signup?role=crew"
          className="rounded-xl bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-gold-400"
        >
          Join as a Yachtie
        </Link>
      </div>
    </div>
  );
}
