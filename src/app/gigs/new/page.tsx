import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Navbar, Footer, BackToDashboard } from "@/components/layout";
import { NewGigForm } from "@/components/gigs";

export const metadata = {
  title: "Post a Gig — YachtieGig",
};

export default async function NewGigPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, yacht_name, full_name")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role !== "captain") {
    redirect("/dashboard");
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pt-20 sm:pt-24">
        <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
          <BackToDashboard className="mb-6" />

          <div className="mb-8">
            <p className="text-sm font-semibold tracking-wide text-gold-600 uppercase">
              Post a gig
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
              List a new opportunity
            </h1>
            <p className="mt-3 text-base text-slate-500">
              {profile.full_name ? `${profile.full_name}, ` : ""}
              post a day-work or multi-day gig for{" "}
              <span className="font-semibold text-navy-900">
                {profile.yacht_name ?? "your yacht"}
              </span>
              . Crew on the job board can apply instantly.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <NewGigForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
