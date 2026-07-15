"use client";

import { useActionState, useState } from "react";
import { submitCrewOnboarding } from "@/app/onboarding/actions";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Toggle } from "@/components/ui/Toggle";
import { Button } from "@/components/ui/Button";
import { SkillsInput } from "@/components/onboarding/SkillsInput";
import { ONBOARDING_CREW_POSITIONS } from "@/lib/onboarding";
import { cn } from "@/lib/utils";
import type { CrewProfile } from "@/lib/crew";
import type { CrewPosition } from "@/types";

interface CrewOnboardingFormProps {
  profile: CrewProfile;
}

export function CrewOnboardingForm({ profile }: CrewOnboardingFormProps) {
  const [state, formAction, isPending] = useActionState(submitCrewOnboarding, {});
  const [position, setPosition] = useState<CrewPosition | "">(profile.position ?? "");
  const [available, setAvailable] = useState(profile.availability_status);

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <div className="space-y-2">
        <span className="block text-sm font-medium text-navy-900">Position</span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {ONBOARDING_CREW_POSITIONS.map((option) => {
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
        <input type="hidden" name="position" value={position} required />
      </div>

      <Input
        label="Daily rate (USD)"
        name="daily_rate"
        type="number"
        min="1"
        step="1"
        placeholder="250"
        defaultValue={profile.daily_rate ?? undefined}
        required
      />

      <Textarea
        label="Bio"
        name="bio"
        placeholder="Tell captains about your experience, certifications, and the types of vessels you've worked on…"
        defaultValue={profile.bio ?? ""}
        hint="Minimum 20 characters. This appears on your crew listing."
        required
      />

      <SkillsInput initialSkills={profile.skills ?? []} />

      <Toggle
        label="Availability status"
        description="Show as available for day work on the crew directory."
        checked={available}
        onChange={setAvailable}
        activeLabel="Active"
        inactiveLabel="Inactive"
      />
      <input type="hidden" name="availability_status" value={String(available)} />

      <Button type="submit" isLoading={isPending}>
        Complete profile
      </Button>

      <p className="text-center text-xs text-slate-400">
        You can update these details anytime from your dashboard.
      </p>
    </form>
  );
}
