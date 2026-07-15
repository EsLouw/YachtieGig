import { formatPosition, truncateText } from "@/lib/crew";
import {
  formatDayRate,
  formatGigDate,
  formatGigDuration,
} from "@/lib/gigs";
import { ApplyButton } from "@/components/gigs/ApplyButton";
import type { GigWithApplication } from "@/lib/gig-queries";

interface GigCardProps {
  gig: GigWithApplication;
}

export function GigCard({ gig }: GigCardProps) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-navy-600/20 hover:shadow-md">
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-block rounded-md bg-gold-500/10 px-2 py-0.5 text-xs font-semibold text-gold-600 ring-1 ring-gold-400/20">
              {formatPosition(gig.position_required)}
            </span>
            <h3 className="mt-2 text-lg font-semibold text-navy-900">{gig.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{gig.yacht_name}</p>
          </div>
          <p className="shrink-0 text-xl font-bold text-navy-900">
            {formatDayRate(gig.day_rate)}
          </p>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-500">
          {truncateText(gig.description, 160)}
        </p>

        <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-slate-500">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2h-.5zm-.208 5.5c-.05.662-.548 1.25-1.228 1.25h-.044c-.68 0-1.178-.588-1.228-1.25a1.25 1.25 0 012.456-.248c.08.409.44.748.944.748h.044c.503 0 .863-.339.944-.748a1.25 1.25 0 012.456.248z"
                clipRule="evenodd"
              />
            </svg>
            {formatGigDate(gig.start_date)}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
            {formatGigDuration(gig.duration_days)}
          </span>
        </div>
      </div>

      <div className="mt-auto border-t border-slate-100 p-4">
        <ApplyButton
          gigId={gig.id}
          applicationStatus={gig.application?.status ?? null}
        />
      </div>
    </article>
  );
}
