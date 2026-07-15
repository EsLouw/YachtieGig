import { createClient } from "@/lib/supabase/server";
import type { CrewFilters, CrewProfile } from "@/lib/crew";

export async function fetchCrewProfiles(filters: CrewFilters): Promise<CrewProfile[]> {
  const supabase = await createClient();

  let query = supabase.from("profiles").select("*").eq("role", "crew");

  if (filters.position !== "all") {
    query = query.eq("position", filters.position);
  }

  if (filters.availability === "available") {
    query = query.eq("availability_status", true);
  } else if (filters.availability === "booked") {
    query = query.eq("availability_status", false);
  }

  const { data, error } = await query
    .order("availability_status", { ascending: false })
    .order("full_name", { ascending: true });

  if (error) {
    console.error("Failed to fetch crew profiles:", error.message);
    return [];
  }

  return data ?? [];
}
