import type { CrewPosition } from "@/types/database";
import type { Database } from "@/types/database";

export type CrewProfile = Database["public"]["Tables"]["profiles"]["Row"];

export type CrewFilterPosition = "all" | "deckhand" | "stew" | "chef" | "engineer";

export type CrewFilterAvailability = "all" | "available" | "booked";

export interface CrewFilters {
  position: CrewFilterPosition;
  availability: CrewFilterAvailability;
}

export const CREW_POSITION_FILTERS: { value: CrewFilterPosition; label: string }[] = [
  { value: "all", label: "All" },
  { value: "deckhand", label: "Deckhand" },
  { value: "stew", label: "Stew" },
  { value: "chef", label: "Chef" },
  { value: "engineer", label: "Engineer" },
];

export const CREW_AVAILABILITY_FILTERS: {
  value: CrewFilterAvailability;
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "available", label: "Available Now" },
  { value: "booked", label: "Booked" },
];

const POSITION_LABELS: Record<CrewPosition, string> = {
  deckhand: "Deckhand",
  stew: "Interior Stew",
  chef: "Chef",
  engineer: "Engineer",
  bosun: "Bosun",
  first_officer: "First Officer",
  captain: "Captain",
  other: "Crew Member",
};

export function formatPosition(position: CrewPosition | null): string {
  if (!position) return "Crew Member";
  return POSITION_LABELS[position];
}

export function formatDailyRate(rate: number | null): string {
  if (rate === null || rate === undefined) return "Rate on request";
  return `$${Math.round(rate).toLocaleString()}/day`;
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}

export function getInitials(name: string | null): string {
  if (!name) return "?";
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function parseCrewFilters(searchParams: {
  position?: string;
  availability?: string;
}): CrewFilters {
  const validPositions = CREW_POSITION_FILTERS.map((p) => p.value);
  const validAvailability = CREW_AVAILABILITY_FILTERS.map((a) => a.value);

  const position = validPositions.includes(searchParams.position as CrewFilterPosition)
    ? (searchParams.position as CrewFilterPosition)
    : "all";

  const availability = validAvailability.includes(
    searchParams.availability as CrewFilterAvailability,
  )
    ? (searchParams.availability as CrewFilterAvailability)
    : "all";

  return { position, availability };
}

export function getActiveFilterLabel(filters: CrewFilters): string | null {
  const parts: string[] = [];

  if (filters.position !== "all") {
    const label = CREW_POSITION_FILTERS.find((p) => p.value === filters.position)?.label;
    if (label) parts.push(label);
  }

  if (filters.availability === "available") {
    parts.push("Available Now");
  } else if (filters.availability === "booked") {
    parts.push("Booked");
  }

  return parts.length > 0 ? parts.join(" · ") : null;
}
