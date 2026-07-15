import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  CaptainOnboardingForm,
  CrewOnboardingForm,
  OnboardingShell,
} from "@/components/onboarding";

export const metadata = {
  title: "Complete Your Profile — YachtieGig",
};

export default async function OnboardingPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) {
    redirect("/login");
  }

  return (
    <OnboardingShell role={profile.role} fullName={profile.full_name}>
      {profile.role === "crew" ? (
        <CrewOnboardingForm profile={profile} />
      ) : (
        <CaptainOnboardingForm profile={profile} />
      )}
    </OnboardingShell>
  );
}
