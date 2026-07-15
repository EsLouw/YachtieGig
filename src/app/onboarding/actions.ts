"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { feetToMeters, isCrewPosition } from "@/lib/onboarding";
import type { AuthFormState } from "@/types";

async function getAuthenticatedUserId() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return { supabase, userId: user.id };
}

function parseSkills(raw: string): string[] {
  if (!raw.trim()) return [];

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => String(item).trim())
      .filter(Boolean)
      .slice(0, 5);
  } catch {
    return [];
  }
}

export async function submitCrewOnboarding(
  _prevState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const { supabase, userId } = await getAuthenticatedUserId();

  const position = formData.get("position") as string;
  const dailyRateRaw = formData.get("daily_rate") as string;
  const bio = (formData.get("bio") as string)?.trim();
  const skillsRaw = formData.get("skills") as string;
  const availabilityStatus = formData.get("availability_status") === "true";

  if (!position || !isCrewPosition(position)) {
    return { error: "Please select a valid position." };
  }

  const dailyRate = Number(dailyRateRaw);
  if (!dailyRateRaw || Number.isNaN(dailyRate) || dailyRate <= 0) {
    return { error: "Daily rate must be a positive number." };
  }

  if (!bio || bio.length < 20) {
    return { error: "Bio must be at least 20 characters." };
  }

  if (bio.length > 1000) {
    return { error: "Bio must be 1,000 characters or fewer." };
  }

  const skills = parseSkills(skillsRaw);
  if (skills.length === 0) {
    return { error: "Please add at least one skill." };
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      position,
      daily_rate: dailyRate,
      bio,
      skills,
      availability_status: availabilityStatus,
    })
    .eq("id", userId)
    .eq("role", "crew");

  if (error) {
    return { error: error.message };
  }

  redirect("/dashboard");
}

export async function submitCaptainOnboarding(
  _prevState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const { supabase, userId } = await getAuthenticatedUserId();

  const yachtName = (formData.get("yacht_name") as string)?.trim();
  const yachtSizeRaw = formData.get("yacht_size") as string;
  const sizeUnit = formData.get("size_unit") as string;
  const companyName = (formData.get("company_name") as string)?.trim();

  if (!yachtName) {
    return { error: "Yacht name is required." };
  }

  if (yachtName.length > 120) {
    return { error: "Yacht name must be 120 characters or fewer." };
  }

  const yachtSize = Number(yachtSizeRaw);
  if (!yachtSizeRaw || Number.isNaN(yachtSize) || yachtSize <= 0) {
    return { error: "Yacht size must be a positive number." };
  }

  const sizeInMeters = sizeUnit === "feet" ? feetToMeters(yachtSize) : yachtSize;

  if (sizeInMeters > 9999) {
    return { error: "Yacht size seems too large. Please check your entry." };
  }

  if (companyName && companyName.length > 120) {
    return { error: "Company name must be 120 characters or fewer." };
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      yacht_name: yachtName,
      yacht_size: sizeInMeters,
      company_name: companyName || null,
    })
    .eq("id", userId)
    .eq("role", "captain");

  if (error) {
    return { error: error.message };
  }

  redirect("/crew");
}
