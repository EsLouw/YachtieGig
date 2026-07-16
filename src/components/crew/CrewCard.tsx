import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  formatDailyRate,
  formatPosition,
  getInitials,
  truncateText,
  type CrewProfile,
} from "@/lib/crew";

interface CrewCardProps {
  profile: CrewProfile;
}

function AvailabilityBadge({ available }: { available: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        available
          ? "bg-emerald-50 text-emerald-700"
          : "bg-slate-100 text-slate-500",
      )}
    >
      <span className="relative flex h-2 w-2">
        {available && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        )}
        <span
          className={cn(
            "relative inline-flex h-2 w-2 rounded-full",
            available ? "bg-emerald-500" : "bg-slate-400",
          )}
        />
      </span>
      {available ? "Available Now" : "Booked"}
    </span>
  );
}

export function CrewCard({ profile }: CrewCardProps) {
  const bioSnippet = profile.bio
    ? truncateText(profile.bio, 120)
    : "Experienced yacht professional ready for day work and seasonal placements.";

  const skills = profile.skills?.slice(0, 4) ?? [];

  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-navy-600/20 hover:shadow-md">
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            {profile.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.avatar_url}
                alt={profile.full_name ?? "Crew member"}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-slate-100"
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-sm font-semibold text-white">
                {getInitials(profile.full_name)}
              </div>
            )}
            <div>
              <h3 className="font-semibold text-navy-900">
                {profile.full_name ?? "Unnamed Crew Member"}
              </h3>
              <span className="mt-1 inline-block rounded-md bg-gold-500/10 px-2 py-0.5 text-xs font-semibold text-gold-600 ring-1 ring-gold-400/20">
                {formatPosition(profile.position)}
              </span>
            </div>
          </div>
          <AvailabilityBadge available={profile.availability_status} />
        </div>

        <p className="mt-4 text-2xl font-bold tracking-tight text-navy-900">
          {formatDailyRate(profile.daily_rate)}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-500">{bioSnippet}</p>

        {skills.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-auto border-t border-slate-100 p-4">
        <Link
          href={`/crew/${profile.id}`}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-navy-800 group-hover:shadow-md"
        >
          View Profile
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
      </div>
    </article>
  );
}
