"use client";

import { useTransition } from "react";
import Link from "next/link";
import { updateApplicationStatus } from "@/app/gigs/actions";
import { formatPosition } from "@/lib/crew";
import type { CrewPosition } from "@/types";
import {
  formatApplicationStatus,
  formatDayRate,
  formatGigDate,
  formatGigDuration,
  formatGigStatus,
} from "@/lib/gigs";
import { cn } from "@/lib/utils";
import type { GigWithApplications } from "@/lib/gig-queries";
import type { ApplicationStatus, GigStatus } from "@/lib/gigs";

function StatusBadge({
  status,
  type,
}: {
  status: ApplicationStatus | GigStatus;
  type: "application" | "gig";
}) {
  const label =
    type === "application"
      ? formatApplicationStatus(status as ApplicationStatus)
      : formatGigStatus(status as GigStatus);

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold",
        status === "pending" && "bg-amber-50 text-amber-700",
        status === "accepted" && "bg-emerald-50 text-emerald-700",
        status === "declined" && "bg-slate-100 text-slate-500",
        status === "open" && "bg-emerald-50 text-emerald-700",
        status === "filled" && "bg-blue-50 text-blue-700",
        status === "completed" && "bg-slate-100 text-slate-500",
      )}
    >
      {label}
    </span>
  );
}

function ApplicationActions({ applicationId }: { applicationId: string }) {
  const [isPending, startTransition] = useTransition();

  function handleAction(status: "accepted" | "declined") {
    startTransition(async () => {
      await updateApplicationStatus(applicationId, status);
    });
  }

  return (
    <div className="flex gap-2">
      <button
        type="button"
        disabled={isPending}
        onClick={() => handleAction("accepted")}
        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
      >
        Accept
      </button>
      <button
        type="button"
        disabled={isPending}
        onClick={() => handleAction("declined")}
        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-red-300 hover:text-red-600 disabled:opacity-50"
      >
        Decline
      </button>
    </div>
  );
}

interface CaptainGigsListProps {
  gigs: GigWithApplications[];
}

export function CaptainGigsList({ gigs }: CaptainGigsListProps) {
  if (gigs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <h3 className="text-lg font-semibold text-navy-900">No gigs posted yet</h3>
        <p className="mt-2 text-sm text-slate-500">
          Post your first day-work gig to start receiving applications from crew.
        </p>
        <Link
          href="/gigs/new"
          className="mt-6 inline-flex rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
        >
          Post a gig
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {gigs.map((gig) => (
        <article
          key={gig.id}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={gig.status} type="gig" />
                <span className="rounded-md bg-gold-500/10 px-2 py-0.5 text-xs font-semibold text-gold-600">
                  {formatPosition(gig.position_required)}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-semibold text-navy-900">{gig.title}</h3>
              <p className="mt-1 text-sm text-slate-500">
                {gig.yacht_name} · {formatGigDate(gig.start_date)} ·{" "}
                {formatGigDuration(gig.duration_days)} · {formatDayRate(gig.day_rate)}
              </p>
            </div>
            <p className="text-sm font-medium text-slate-500">
              {gig.applications.length}{" "}
              {gig.applications.length === 1 ? "application" : "applications"}
            </p>
          </div>

          {gig.applications.length > 0 ? (
            <ul className="mt-5 divide-y divide-slate-100 rounded-xl border border-slate-100">
              {gig.applications.map((app) => (
                <li
                  key={app.id}
                  className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-medium text-navy-900">
                      {app.crew?.full_name ?? "Unknown crew member"}
                    </p>
                    <p className="text-xs text-slate-500">
                      {app.crew?.position
                        ? formatPosition(app.crew.position as CrewPosition)
                        : "Crew member"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={app.status} type="application" />
                    {app.status === "pending" && (
                      <ApplicationActions applicationId={app.id} />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-slate-400">No applications yet.</p>
          )}
        </article>
      ))}
    </div>
  );
}
