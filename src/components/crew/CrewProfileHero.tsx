import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  formatDailyRate,
  formatPosition,
  getInitials,
  type CrewProfile,
} from "@/lib/crew";

interface CrewProfileHeroProps {
  profile: CrewProfile;
  isOwner: boolean;
  isCaptainViewer: boolean;
  isLoggedIn: boolean;
}

function AvailabilityIndicator({ available }: { available: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium",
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
            available ? "bg-emerald-400" : "bg-slate-400",
          )}
        />
      </span>
      {available ? "Available Now" : "Currently Booked"}
    </span>
  );
}

export function CrewProfileHero({
  profile,
  isOwner,
  isCaptainViewer,
  isLoggedIn,
}: CrewProfileHeroProps) {
  const hasCv = Boolean(profile.cv_url);

  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="relative bg-navy-900 px-6 pb-16 pt-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,175,55,0.12)_0%,_transparent_60%)]" />
          <div className="relative mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl bg-white ring-4 ring-white/20">
            {profile.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.avatar_url}
                alt={profile.full_name ?? "Crew member"}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-3xl font-bold text-navy-900">
                {getInitials(profile.full_name)}
              </span>
            )}
          </div>
        </div>

        <div className="relative -mt-10 px-6 pb-6">
          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
            <h1 className="text-xl font-bold tracking-tight text-navy-900">
              {profile.full_name ?? "Crew Member"}
            </h1>
            <p className="mt-1 text-sm font-semibold text-gold-600">
              {formatPosition(profile.position)}
            </p>

            <p className="mt-4 text-2xl font-bold text-navy-900">
              {formatDailyRate(profile.daily_rate)}
            </p>

            <div className="mt-4">
              <AvailabilityIndicator available={profile.availability_status} />
            </div>

            {profile.phone && (
              <p className="mt-4 text-sm text-slate-500">{profile.phone}</p>
            )}
          </div>

          <div className="mt-4 space-y-3">
            {hasCv && !isOwner && (
              <a
                href={profile.cv_url!}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-navy-900 transition hover:border-navy-600/30 hover:bg-slate-50"
              >
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M10 3v10m0 0l-3.5-3.5M10 13l3.5-3.5M4 16h12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Download CV
              </a>
            )}

            {!hasCv && !isOwner && (
              <span className="flex w-full cursor-not-allowed items-center justify-center rounded-xl border border-dashed border-slate-200 px-4 py-3 text-sm font-medium text-slate-400">
                CV not uploaded
              </span>
            )}

            {isOwner ? (
              <Link
                href="/onboarding"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-4 py-3 text-sm font-semibold text-navy-900 shadow-sm transition hover:bg-gold-400 hover:shadow-md"
              >
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M13.5 3.5l3 3L7 16H4v-3l9.5-9.5z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Edit CV &amp; Profile
              </Link>
            ) : isCaptainViewer ? (
              <Link
                href="/gigs/new"
                className="flex w-full items-center justify-center rounded-xl bg-gold-500 px-4 py-3 text-sm font-semibold text-navy-900 transition hover:bg-gold-400"
              >
                Hire for Gig
              </Link>
            ) : !isLoggedIn ? (
              <Link
                href="/login"
                className="flex w-full items-center justify-center rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
              >
                Log in to Hire
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </aside>
  );
}
