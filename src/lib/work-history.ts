export interface WorkHistoryEntry {
  vessel_name: string;
  vessel_size?: number | null;
  role: string;
  start_date: string;
  end_date?: string | null;
  description?: string | null;
}

export function parseWorkHistory(raw: unknown): WorkHistoryEntry[] {
  if (!Array.isArray(raw)) return [];

  const entries: WorkHistoryEntry[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const item = entry as Record<string, unknown>;
    if (typeof item.vessel_name !== "string" || typeof item.role !== "string") {
      continue;
    }
    if (typeof item.start_date !== "string") continue;

    entries.push({
      vessel_name: item.vessel_name,
      vessel_size: typeof item.vessel_size === "number" ? item.vessel_size : null,
      role: item.role,
      start_date: item.start_date,
      end_date: typeof item.end_date === "string" ? item.end_date : null,
      description: typeof item.description === "string" ? item.description : null,
    });
  }

  return entries.sort(
    (a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime(),
  );
}

export function formatWorkPeriod(startDate: string, endDate?: string | null): string {
  const start = new Date(`${startDate}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  if (!endDate) return `${start} — Present`;

  const end = new Date(`${endDate}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return `${start} — ${end}`;
}

export function formatVesselSize(meters: number | null | undefined): string | null {
  if (!meters) return null;
  return `${meters}m`;
}
