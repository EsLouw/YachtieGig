import type { CrewProfile } from "@/lib/crew";
import type { CrewPosition } from "@/types";

export const ONBOARDING_CREW_POSITIONS: { value: CrewPosition; label: string }[] = [
  { value: "deckhand", label: "Deckhand" },
  { value: "stew", label: "Stew" },
  { value: "chef", label: "Chef" },
  { value: "engineer", label: "Engineer" },
  { value: "bosun", label: "Bosun" },
  { value: "first_officer", label: "First Officer" },
];

const VALID_CREW_POSITIONS = ONBOARDING_CREW_POSITIONS.map((p) => p.value);

export function isCrewPosition(value: string): value is CrewPosition {
  return VALID_CREW_POSITIONS.includes(value as CrewPosition);
}

export function isProfileComplete(profile: CrewProfile): boolean {
  if (profile.role === "crew") {
    return Boolean(profile.position && profile.daily_rate && profile.bio?.trim());
  }

  return Boolean(profile.yacht_name?.trim() && profile.yacht_size);
}

export function feetToMeters(feet: number): number {
  return Math.round(feet * 0.3048 * 100) / 100;
}

export function metersToFeet(meters: number): number {
  return Math.round((meters / 0.3048) * 100) / 100;
}
