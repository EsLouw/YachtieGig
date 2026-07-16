import type { RoleGuide } from "@/types";
import { cn } from "@/lib/utils";

const guides: RoleGuide[] = [
  {
    role: "captain",
    title: "For Captains",
    subtitle: "Source elite crew in minutes, not weeks.",
    steps: [
      {
        step: 1,
        title: "Post your gig",
        description:
          "List day-work shifts or long-term crew positions with your requirements, dates, and budget.",
      },
      {
        step: 2,
        title: "Browse verified crew",
        description:
          "Filter by role, experience, certifications, and daily rates. Review profiles and references.",
      },
      {
        step: 3,
        title: "Hire with confidence",
        description:
          "Connect directly, confirm availability, and process secure payments through the platform.",
      },
    ],
  },
  {
    role: "crew",
    title: "For Yachties",
    subtitle: "Land your next gig on the world's finest vessels.",
    steps: [
      {
        step: 1,
        title: "Build your profile",
        description:
          "Showcase your experience, certifications, daily rate, and availability to captains worldwide.",
      },
      {
        step: 2,
        title: "Discover opportunities",
        description:
          "Browse day-work gigs and long-term positions across motor yachts, sailboats, and superyachts.",
      },
      {
        step: 3,
        title: "Get hired & paid",
        description:
          "Apply with one click, confirm your booking, and receive secure payments when the job is done.",
      },
    ],
  },
];

function StepCard({
  step,
  title,
  description,
  accent,
}: {
  step: number;
  title: string;
  description: string;
  accent: "navy" | "gold";
}) {
  return (
    <div className="flex gap-4">
      <div
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold",
          accent === "navy"
            ? "bg-navy-700 text-white"
            : "bg-gold-500/15 text-gold-600 ring-1 ring-gold-400/30",
        )}
      >
        {step}
      </div>
      <div>
        <h4
          className={cn(
            "font-semibold",
            accent === "navy" ? "text-navy-900" : "text-white",
          )}
        >
          {title}
        </h4>
        <p
          className={cn(
            "mt-1 text-sm leading-relaxed",
            accent === "navy" ? "text-slate-500" : "text-slate-300",
          )}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

function RolePanel({ guide }: { guide: RoleGuide }) {
  const isCaptain = guide.role === "captain";
  const sectionId = isCaptain ? "find-crew" : "find-work";

  return (
    <div
      id={sectionId}
      className={cn(
        "scroll-mt-28 rounded-2xl border p-8 sm:p-10",
        isCaptain
          ? "border-navy-700/10 bg-white shadow-sm shadow-navy-900/5"
          : "border-gold-400/20 bg-gradient-to-br from-navy-900 to-navy-800",
      )}
    >
      <div className="mb-8">
        <span
          className={cn(
            "inline-block rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase",
            isCaptain
              ? "bg-navy-700/10 text-navy-700"
              : "bg-gold-500/15 text-gold-400",
          )}
        >
          {guide.title}
        </span>
        <h3
          className={cn(
            "mt-3 text-2xl font-bold tracking-tight sm:text-3xl",
            isCaptain ? "text-navy-900" : "text-white",
          )}
        >
          {guide.subtitle}
        </h3>
      </div>

      <div className="space-y-6">
        {guide.steps.map((s) => (
          <StepCard
            key={s.step}
            step={s.step}
            title={s.title}
            description={s.description}
            accent={isCaptain ? "navy" : "gold"}
          />
        ))}
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            How it works
          </h2>
          <p className="mt-4 text-base text-slate-500 sm:text-lg">
            Two sides of the same premium marketplace — built for captains and crew alike.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {guides.map((guide) => (
            <RolePanel key={guide.role} guide={guide} />
          ))}
        </div>
      </div>
    </section>
  );
}
