import { cn } from "@/lib/utils";

interface ToggleProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  activeLabel?: string;
  inactiveLabel?: string;
}

export function Toggle({
  label,
  description,
  checked,
  onChange,
  activeLabel = "Active",
  inactiveLabel = "Inactive",
}: ToggleProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-4">
      <div>
        <p className="text-sm font-medium text-navy-900">{label}</p>
        {description && (
          <p className="mt-0.5 text-xs text-slate-500">{description}</p>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition",
          checked ? "bg-emerald-500" : "bg-slate-200",
        )}
      >
        <span
          className={cn(
            "inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition",
            checked ? "translate-x-7" : "translate-x-1",
          )}
        />
        <span className="sr-only">
          {checked ? activeLabel : inactiveLabel}
        </span>
      </button>
    </div>
  );
}
