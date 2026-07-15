"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { GIG_POSITION_FILTERS, type GigFilterPosition } from "@/lib/gigs";

interface GigFiltersBarProps {
  position: GigFilterPosition;
}

export function GigFiltersBar({ position }: GigFiltersBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updatePosition(value: GigFilterPosition) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete("position");
    } else {
      params.set("position", value);
    }
    const query = params.toString();
    router.push(query ? `/gigs?${query}` : "/gigs", { scroll: false });
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
        Filter by position
      </span>
      <div className="mt-3 flex flex-wrap gap-2">
        {GIG_POSITION_FILTERS.map((option) => {
          const isActive = position === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => updatePosition(option.value)}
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
