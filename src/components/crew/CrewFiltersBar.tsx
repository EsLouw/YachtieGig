"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  CREW_AVAILABILITY_FILTERS,
  CREW_POSITION_FILTERS,
  type CrewFilterAvailability,
  type CrewFilterPosition,
} from "@/lib/crew";

interface CrewFiltersProps {
  position: CrewFilterPosition;
  availability: CrewFilterAvailability;
}

function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="space-y-2">
      <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = value === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-medium transition",
                isActive
                  ? "bg-navy-900 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-navy-600/30 hover:text-navy-900",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function CrewFiltersBar({ position, availability }: CrewFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updateFilters(next: Partial<CrewFiltersProps>) {
    const params = new URLSearchParams(searchParams.toString());

    const newPosition = next.position ?? position;
    const newAvailability = next.availability ?? availability;

    if (newPosition === "all") {
      params.delete("position");
    } else {
      params.set("position", newPosition);
    }

    if (newAvailability === "all") {
      params.delete("availability");
    } else {
      params.set("availability", newAvailability);
    }

    const query = params.toString();
    router.push(query ? `/crew?${query}` : "/crew", { scroll: false });
  }

  const hasActiveFilters = position !== "all" || availability !== "all";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid flex-1 gap-6 sm:grid-cols-2">
          <FilterGroup
            label="Position"
            options={CREW_POSITION_FILTERS}
            value={position}
            onChange={(value) => updateFilters({ position: value })}
          />
          <FilterGroup
            label="Availability"
            options={CREW_AVAILABILITY_FILTERS}
            value={availability}
            onChange={(value) => updateFilters({ availability: value })}
          />
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={() =>
              updateFilters({ position: "all", availability: "all" })
            }
            className="shrink-0 text-sm font-medium text-slate-500 transition hover:text-navy-900"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
