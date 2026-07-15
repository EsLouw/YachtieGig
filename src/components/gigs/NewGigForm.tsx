"use client";

import { useActionState, useState } from "react";
import { createGig } from "@/app/gigs/actions";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { GIG_POST_POSITIONS } from "@/lib/gigs";
import { cn } from "@/lib/utils";
import type { CrewPosition } from "@/types";

export function NewGigForm() {
  const [state, formAction, isPending] = useActionState(createGig, {});
  const [position, setPosition] = useState<CrewPosition | "">("");

  const today = new Date().toISOString().split("T")[0];

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <Input
        label="Gig title"
        name="title"
        type="text"
        placeholder="Daywork — Deckhand needed in Antibes"
        required
      />

      <Textarea
        label="Description"
        name="description"
        placeholder="Describe the work, schedule, location, and any requirements…"
        hint="Minimum 20 characters."
        required
      />

      <div className="space-y-2">
        <span className="block text-sm font-medium text-navy-900">Position required</span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {GIG_POST_POSITIONS.map((option) => {
            const isSelected = position === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setPosition(option.value)}
                className={cn(
                  "rounded-xl border px-3 py-3 text-sm font-medium transition",
                  isSelected
                    ? "border-navy-700 bg-navy-900 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-navy-600/30",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <input type="hidden" name="position_required" value={position} required />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Input
          label="Day rate (USD)"
          name="day_rate"
          type="number"
          min="1"
          step="1"
          placeholder="300"
          required
        />
        <Input
          label="Duration (days)"
          name="duration_days"
          type="number"
          min="1"
          step="1"
          defaultValue="1"
          required
        />
      </div>

      <Input
        label="Start date"
        name="start_date"
        type="date"
        min={today}
        required
      />

      <Button type="submit" isLoading={isPending}>
        Post gig
      </Button>
    </form>
  );
}
