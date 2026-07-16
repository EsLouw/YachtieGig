import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { Navbar, Footer, BackToDashboard } from "@/components/layout";
import {
  CrewProfileHero,
  SkillsCertifications,
  WorkHistoryTimeline,
} from "@/components/crew";
import { fetchCrewProfileById } from "@/lib/crew-queries";
import { formatPosition } from "@/lib/crew";
import { parseWorkHistory } from "@/lib/work-history";

interface CrewProfilePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: CrewProfilePageProps): Promise<Metadata> {
  const { id } = await params;
  const profile = await fetchCrewProfileById(id);

  if (!profile) {
    return { title: "Crew Profile — YachtieGig" };
  }

  const name = profile.full_name ?? "Crew Member";
  const position = formatPosition(profile.position);

  return {
    title: `${name} — ${position} | YachtieGig`,
    description: profile.bio ?? `View ${name}'s yacht crew profile on YachtieGig.`,
  };
}

export default async function CrewProfilePage({ params }: CrewProfilePageProps) {
  const { id } = await params;
  const profile = await fetchCrewProfileById(id);

  if (!profile) {
    notFound();
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isOwner = user?.id === profile.id;
  let isCaptainViewer = false;

  if (user && !isOwner) {
    const { data: viewerProfile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();
    isCaptainViewer = viewerProfile?.role === "captain";
  }

  const workHistory = parseWorkHistory(profile.work_history);
  const skills = profile.skills ?? [];
  const certifications = profile.certifications ?? [];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pt-20 sm:pt-24">
        <section className="border-b border-navy-800/20 bg-navy-900">
          <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-4">
              {isOwner ? (
                <BackToDashboard className="border-white/10 bg-white/5 text-white hover:border-gold-400/40 hover:bg-white/10 hover:text-white" />
              ) : (
                <>
                  {isCaptainViewer && (
                    <Link
                      href="/crew"
                      className="group inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        className="h-4 w-4 transition group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      >
                        <path
                          d="M12.5 15L7.5 10l5-5"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Back to Crew Directory
                    </Link>
                  )}
                  {user && (
                    <BackToDashboard className="border-white/10 bg-white/5 text-white hover:border-gold-400/40 hover:bg-white/10 hover:text-white" />
                  )}
                </>
              )}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-10">
            <CrewProfileHero
              profile={profile}
              isOwner={isOwner}
              isCaptainViewer={isCaptainViewer}
              isLoggedIn={Boolean(user)}
            />

            <div className="space-y-8">
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-lg font-semibold text-navy-900">About</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {profile.bio ??
                    "This crew member is building their profile on YachtieGig. Check back soon for a full bio."}
                </p>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-lg font-semibold text-navy-900">
                  Vessel Experience
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Professional yachting history and past placements.
                </p>
                <div className="mt-6">
                  <WorkHistoryTimeline entries={workHistory} />
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-lg font-semibold text-navy-900">
                  Skills &amp; Certifications
                </h2>
                <div className="mt-6">
                  <SkillsCertifications
                    skills={skills}
                    certifications={certifications}
                  />
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
