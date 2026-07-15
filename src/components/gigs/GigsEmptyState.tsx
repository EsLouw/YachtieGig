import Link from "next/link";

export function GigsEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-navy-900/5">
        <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-navy-600" aria-hidden="true">
          <path
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h3 className="mt-6 text-lg font-semibold text-navy-900">No gigs available</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
        There are no open gigs matching your filters right now. Check back soon — captains
        post new day-work opportunities daily.
      </p>
      <Link
        href="/gigs"
        className="mt-8 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-navy-600/30"
      >
        Clear filters
      </Link>
    </div>
  );
}
