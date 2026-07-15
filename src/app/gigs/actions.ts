"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { formatPosition } from "@/lib/crew";
import type { CrewPosition } from "@/types";
import type { AuthFormState } from "@/types";

const VALID_POSITIONS: CrewPosition[] = [
  "deckhand",
  "stew",
  "chef",
  "engineer",
  "bosun",
  "first_officer",
];

async function requireAuth() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, role, yacht_name")
    .eq("id", user.id)
    .single();

  if (!profile) redirect("/login");

  return { supabase, user, profile };
}

export async function createGig(
  _prevState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const { supabase, user, profile } = await requireAuth();

  if (profile.role !== "captain") {
    return { error: "Only captains can post gigs." };
  }

  const title = (formData.get("title") as string)?.trim();
  const description = (formData.get("description") as string)?.trim();
  const positionRequired = formData.get("position_required") as string;
  const dayRateRaw = formData.get("day_rate") as string;
  const startDate = formData.get("start_date") as string;
  const durationDaysRaw = formData.get("duration_days") as string;

  if (!title || title.length < 3) {
    return { error: "Title must be at least 3 characters." };
  }

  if (!description || description.length < 20) {
    return { error: "Description must be at least 20 characters." };
  }

  if (!VALID_POSITIONS.includes(positionRequired as CrewPosition)) {
    return { error: "Please select a valid position." };
  }

  const dayRate = Number(dayRateRaw);
  if (!dayRateRaw || Number.isNaN(dayRate) || dayRate <= 0) {
    return { error: "Day rate must be a positive number." };
  }

  if (!startDate) {
    return { error: "Start date is required." };
  }

  const today = new Date().toISOString().split("T")[0];
  if (startDate < today) {
    return { error: "Start date cannot be in the past." };
  }

  const durationDays = Number(durationDaysRaw);
  if (!durationDaysRaw || Number.isNaN(durationDays) || durationDays < 1 || !Number.isInteger(durationDays)) {
    return { error: "Duration must be at least 1 day." };
  }

  const yachtName = profile.yacht_name?.trim();
  if (!yachtName) {
    return {
      error: "Please complete your yacht details in onboarding before posting a gig.",
    };
  }

  const { error } = await supabase.from("gigs").insert({
    captain_id: user.id,
    title,
    description,
    position_required: positionRequired as CrewPosition,
    day_rate: dayRate,
    start_date: startDate,
    duration_days: durationDays,
    yacht_name: yachtName,
    status: "open",
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/gigs");
  redirect("/dashboard");
}

export async function applyToGig(gigId: string): Promise<AuthFormState> {
  const { supabase, user, profile } = await requireAuth();

  if (profile.role !== "crew") {
    return { error: "Only crew members can apply to gigs." };
  }

  if (!gigId) {
    return { error: "Invalid gig." };
  }

  const { data: gig } = await supabase
    .from("gigs")
    .select("id, status, position_required")
    .eq("id", gigId)
    .single();

  if (!gig || gig.status !== "open") {
    return { error: "This gig is no longer accepting applications." };
  }

  const { data: existing } = await supabase
    .from("applications")
    .select("id")
    .eq("gig_id", gigId)
    .eq("crew_id", user.id)
    .maybeSingle();

  if (existing) {
    return { error: "You have already applied to this gig." };
  }

  const { error } = await supabase.from("applications").insert({
    gig_id: gigId,
    crew_id: user.id,
    status: "pending",
  });

  if (error) {
    if (error.code === "23505") {
      return { error: "You have already applied to this gig." };
    }
    return { error: error.message };
  }

  revalidatePath("/gigs");
  revalidatePath("/dashboard");
  return { success: `Application submitted for ${formatPosition(gig.position_required)} gig.` };
}

export async function updateApplicationStatus(
  applicationId: string,
  status: "accepted" | "declined",
): Promise<AuthFormState> {
  const { supabase, user, profile } = await requireAuth();

  if (profile.role !== "captain") {
    return { error: "Only captains can manage applications." };
  }

  const { data: application } = await supabase
    .from("applications")
    .select("id, gig_id")
    .eq("id", applicationId)
    .single();

  if (!application) {
    return { error: "Application not found." };
  }

  const { data: gig } = await supabase
    .from("gigs")
    .select("captain_id")
    .eq("id", application.gig_id)
    .single();

  if (!gig || gig.captain_id !== user.id) {
    return { error: "You can only manage applications for your own gigs." };
  }

  const { error } = await supabase
    .from("applications")
    .update({ status })
    .eq("id", applicationId);

  if (error) {
    return { error: error.message };
  }

  if (status === "accepted") {
    await supabase
      .from("gigs")
      .update({ status: "filled" })
      .eq("id", application.gig_id);
  }

  revalidatePath("/dashboard");
  return { success: `Application ${status}.` };
}
