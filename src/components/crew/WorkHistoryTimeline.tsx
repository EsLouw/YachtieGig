import {
  formatVesselSize,
  formatWorkPeriod,
  type WorkHistoryEntry,
} from "@/lib/work-history";

interface WorkHistoryTimelineProps {
  entries: WorkHistoryEntry[];
}

export function WorkHistoryTimeline({ entries }: WorkHistoryTimelineProps) {
  if (entries.length === 0) {
    return (
      <p className="text-sm leading-relaxed text-slate-500">
        Vessel experience will appear here once added to this profile.
      </p>
    );
  }

  return (
    <ol className="relative space-y-0 border-l border-slate-200 pl-6">
      {entries.map((entry, index) => {
        const sizeLabel = formatVesselSize(entry.vessel_size);

        return (
          <li key={`${entry.vessel_name}-${entry.start_date}-${index}`} className="pb-8 last:pb-0">
            <span className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full border-2 border-white bg-gold-500 ring-2 ring-gold-400/30" />

            <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-5 transition hover:border-navy-600/10 hover:bg-white">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-semibold text-navy-900">{entry.vessel_name}</h3>
                  <p className="text-sm font-medium text-gold-600">{entry.role}</p>
                </div>
                <p className="shrink-0 text-xs font-medium text-slate-400">
                  {formatWorkPeriod(entry.start_date, entry.end_date)}
                </p>
              </div>

              {sizeLabel && (
                <p className="mt-2 text-xs font-medium text-slate-500">{sizeLabel} vessel</p>
              )}

              {entry.description && (
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {entry.description}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
