import { createClient } from "@/lib/supabase/server";
import type { GigFilters } from "@/lib/gigs";
import type { Database } from "@/types/database";

export type Gig = Database["public"]["Tables"]["gigs"]["Row"];
export type Application = Database["public"]["Tables"]["applications"]["Row"];

export type GigWithApplication = Gig & {
  application: Application | null;
};

export type ApplicationWithGig = Application & {
  gig: Gig;
};

export type GigWithApplications = Gig & {
  applications: (Application & {
    crew: { full_name: string | null; position: string | null };
  })[];
};

export async function fetchOpenGigs(
  filters: GigFilters,
  crewId?: string,
): Promise<GigWithApplication[]> {
  const supabase = await createClient();

  let query = supabase
    .from("gigs")
    .select("*")
    .eq("status", "open")
    .gte("start_date", new Date().toISOString().split("T")[0])
    .order("start_date", { ascending: true });

  if (filters.position !== "all") {
    query = query.eq("position_required", filters.position);
  }

  const { data: gigs, error } = await query;

  if (error || !gigs) {
    console.error("Failed to fetch gigs:", error?.message);
    return [];
  }

  if (!crewId) {
    return gigs.map((gig) => ({ ...gig, application: null }));
  }

  const gigIds = gigs.map((g) => g.id);
  const { data: applications } = await supabase
    .from("applications")
    .select("*")
    .eq("crew_id", crewId)
    .in("gig_id", gigIds);

  const appMap = new Map(applications?.map((a) => [a.gig_id, a]) ?? []);

  return gigs.map((gig) => ({
    ...gig,
    application: appMap.get(gig.id) ?? null,
  }));
}

export async function fetchCrewApplications(crewId: string): Promise<ApplicationWithGig[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("applications")
    .select("*, gig:gigs(*)")
    .eq("crew_id", crewId)
    .order("created_at", { ascending: false });

  if (error || !data) {
    console.error("Failed to fetch crew applications:", error?.message);
    return [];
  }

  return data as ApplicationWithGig[];
}

export async function fetchCaptainGigs(captainId: string): Promise<GigWithApplications[]> {
  const supabase = await createClient();

  const { data: gigs, error } = await supabase
    .from("gigs")
    .select("*")
    .eq("captain_id", captainId)
    .order("created_at", { ascending: false });

  if (error || !gigs) {
    console.error("Failed to fetch captain gigs:", error?.message);
    return [];
  }

  const gigIds = gigs.map((g) => g.id);

  if (gigIds.length === 0) return [];

  const { data: applications } = await supabase
    .from("applications")
    .select("id, gig_id, crew_id, status, created_at")
    .in("gig_id", gigIds)
    .order("created_at", { ascending: false });

  const crewIds = [...new Set((applications ?? []).map((a) => a.crew_id))];
  const crewMap = new Map<string, { full_name: string | null; position: string | null }>();

  if (crewIds.length > 0) {
    const { data: crewProfiles } = await supabase
      .from("profiles")
      .select("id, full_name, position")
      .in("id", crewIds);

    for (const crew of crewProfiles ?? []) {
      crewMap.set(crew.id, {
        full_name: crew.full_name,
        position: crew.position,
      });
    }
  }

  const appsByGig = new Map<string, GigWithApplications["applications"]>();

  for (const app of applications ?? []) {
    const existing = appsByGig.get(app.gig_id) ?? [];
    existing.push({
      ...app,
      crew: crewMap.get(app.crew_id) ?? { full_name: null, position: null },
    });
    appsByGig.set(app.gig_id, existing);
  }

  return gigs.map((gig) => ({
    ...gig,
    applications: appsByGig.get(gig.id) ?? [],
  }));
}
