"use client";

import { useState, useTransition } from "react";
import { applyToGig } from "@/app/gigs/actions";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { ApplicationStatus } from "@/lib/gigs";

interface ApplyButtonProps {
  gigId: string;
  applicationStatus: ApplicationStatus | null;
}

export function ApplyButton({ gigId, applicationStatus }: ApplyButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [applied, setApplied] = useState(!!applicationStatus);

  const status = applicationStatus ?? (applied ? "pending" : null);

  function handleApply() {
    setError(null);
    startTransition(async () => {
      const result = await applyToGig(gigId);
      if (result.error) {
        setError(result.error);
      } else {
        setApplied(true);
      }
    });
  }

  if (status === "pending") {
    return (
      <div className="w-full rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm font-semibold text-amber-700">
        Application Pending
      </div>
    );
  }

  if (status === "accepted") {
    return (
      <div className="w-full rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-700">
        Accepted
      </div>
    );
  }

  if (status === "declined") {
    return (
      <div className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-semibold text-slate-500">
        Declined
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <Button
        type="button"
        onClick={handleApply}
        isLoading={isPending}
        className={cn(error && "ring-2 ring-red-300")}
      >
        Apply Now
      </Button>
      {error && <p className="text-center text-xs text-red-500">{error}</p>}
    </div>
  );
}
