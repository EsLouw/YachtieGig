import type { CrewPosition } from "@/types";

export type GigStatus = "open" | "filled" | "completed";
export type ApplicationStatus = "pending" | "accepted" | "declined";

export type GigFilterPosition = "all" | "deckhand" | "stew" | "chef" | "engineer";

export interface GigFilters {
  position: GigFilterPosition;
}

export const GIG_POSITION_FILTERS: { value: GigFilterPosition; label: string }[] = [
  { value: "all", label: "All" },
  { value: "deckhand", label: "Deckhand" },
  { value: "stew", label: "Stew" },
  { value: "chef", label: "Chef" },
  { value: "engineer", label: "Engineer" },
];

export const GIG_POST_POSITIONS: { value: CrewPosition; label: string }[] = [
  { value: "deckhand", label: "Deckhand" },
  { value: "stew", label: "Stew" },
  { value: "chef", label: "Chef" },
  { value: "engineer", label: "Engineer" },
];

export function parseGigFilters(searchParams: {
  position?: string;
}): GigFilters {
  const valid = GIG_POSITION_FILTERS.map((p) => p.value);
  const position = valid.includes(searchParams.position as GigFilterPosition)
    ? (searchParams.position as GigFilterPosition)
    : "all";
  return { position };
}

export function formatDayRate(rate: number): string {
  return `$${Math.round(rate).toLocaleString()}/day`;
}

export function formatGigDuration(days: number): string {
  if (days === 1) return "1 day";
  return `${days} days`;
}

export function formatGigDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatApplicationStatus(status: ApplicationStatus): string {
  const labels: Record<ApplicationStatus, string> = {
    pending: "Pending",
    accepted: "Accepted",
    declined: "Declined",
  };
  return labels[status];
}

export function formatGigStatus(status: GigStatus): string {
  const labels: Record<GigStatus, string> = {
    open: "Open",
    filled: "Filled",
    completed: "Completed",
  };
  return labels[status];
}
