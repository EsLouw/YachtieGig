import Link from "next/link";
import { formatPosition } from "@/lib/crew";
import {
  formatApplicationStatus,
  formatDayRate,
  formatGigDate,
  formatGigDuration,
} from "@/lib/gigs";
import { cn } from "@/lib/utils";
import type { ApplicationWithGig } from "@/lib/gig-queries";
import type { ApplicationStatus } from "@/lib/gigs";

function ApplicationStatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold",
        status === "pending" && "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
        status === "accepted" && "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
        status === "declined" && "bg-slate-100 text-slate-500 ring-1 ring-slate-200",
      )}
    >
      {formatApplicationStatus(status)}
    </span>
  );
}

function StatusSummary({ applications }: { applications: ApplicationWithGig[] }) {
  const counts = {
    pending: applications.filter((a) => a.status === "pending").length,
    accepted: applications.filter((a) => a.status === "accepted").length,
    declined: applications.filter((a) => a.status === "declined").length,
  };

  const items = [
    { label: "Pending", count: counts.pending, className: "bg-amber-50 ring-amber-200 text-amber-700" },
    { label: "Accepted", count: counts.accepted, className: "bg-emerald-50 ring-emerald-200 text-emerald-700" },
    { label: "Declined", count: counts.declined, className: "bg-slate-100 ring-slate-200 text-slate-600" },
  ];

  return (
    <div className="mb-6 flex flex-wrap gap-3">
      {items.map((item) => (
        <div
          key={item.label}
          className={cn("rounded-xl px-4 py-3 ring-1", item.className)}
        >
          <p className="text-2xl font-bold">{item.count}</p>
          <p className="text-xs font-medium opacity-80">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

interface CrewApplicationsListProps {
  applications: ApplicationWithGig[];
}

export function CrewApplicationsList({ applications }: CrewApplicationsListProps) {
  if (applications.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <h3 className="text-lg font-semibold text-navy-900">No applications yet</h3>
        <p className="mt-2 text-sm text-slate-500">
          Head to the job board to find and apply for open gigs.
        </p>
        <Link
          href="/gigs"
          className="mt-6 inline-flex rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
        >
          Find Work
        </Link>
      </div>
    );
  }

  return (
    <>
      <StatusSummary applications={applications} />
      <div className="space-y-4">
        {applications.map((app) => (
          <article
            key={app.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <ApplicationStatusBadge status={app.status} />
                  <span className="rounded-md bg-gold-500/10 px-2 py-0.5 text-xs font-semibold text-gold-600">
                    {formatPosition(app.gig.position_required)}
                  </span>
                </div>
                <h3 className="mt-2 font-semibold text-navy-900">{app.gig.title}</h3>
                <p className="mt-1 text-sm text-slate-500">
                  {app.gig.yacht_name} · {formatGigDate(app.gig.start_date)} ·{" "}
                  {formatGigDuration(app.gig.duration_days)} · {formatDayRate(app.gig.day_rate)}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
