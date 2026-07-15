"use client";

import { useActionState, useState } from "react";
import { submitCaptainOnboarding } from "@/app/onboarding/actions";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { CrewProfile } from "@/lib/crew";

interface CaptainOnboardingFormProps {
  profile: CrewProfile;
}

export function CaptainOnboardingForm({ profile }: CaptainOnboardingFormProps) {
  const [state, formAction, isPending] = useActionState(submitCaptainOnboarding, {});
  const [sizeUnit, setSizeUnit] = useState<"meters" | "feet">("meters");

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <Input
        label="Yacht name"
        name="yacht_name"
        type="text"
        placeholder="M/Y Serenity"
        defaultValue={profile.yacht_name ?? ""}
        required
      />

      <div className="space-y-2">
        <label htmlFor="yacht_size" className="block text-sm font-medium text-navy-900">
          Yacht size
        </label>
        <div className="flex gap-3">
          <input
            id="yacht_size"
            name="yacht_size"
            type="number"
            min="1"
            step="0.1"
            placeholder={sizeUnit === "meters" ? "45" : "148"}
            defaultValue={profile.yacht_size ?? undefined}
            required
            className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 transition focus:border-navy-600 focus:ring-2 focus:ring-navy-600/20 focus:outline-none"
          />
          <div className="flex rounded-xl border border-slate-200 bg-white p-1">
            {(["meters", "feet"] as const).map((unit) => (
              <button
                key={unit}
                type="button"
                onClick={() => setSizeUnit(unit)}
                className={cn(
                  "rounded-lg px-3 py-2 text-xs font-semibold capitalize transition",
                  sizeUnit === unit
                    ? "bg-navy-900 text-white"
                    : "text-slate-500 hover:text-navy-900",
                )}
              >
                {unit}
              </button>
            ))}
          </div>
        </div>
        <input type="hidden" name="size_unit" value={sizeUnit} />
        <p className="text-xs text-slate-400">
          Stored in meters for consistency across listings.
        </p>
      </div>

      <Input
        label="Company / charter name"
        name="company_name"
        type="text"
        placeholder="Optional"
        defaultValue={profile.company_name ?? ""}
      />

      <Button type="submit" isLoading={isPending}>
        Complete profile
      </Button>

      <p className="text-center text-xs text-slate-400">
        Once complete, you&apos;ll be taken to the crew directory to start hiring.
      </p>
    </form>
  );
}
