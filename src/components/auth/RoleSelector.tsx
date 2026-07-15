"use client";

import { cn } from "@/lib/utils";
import type { UserRole } from "@/types";

interface RoleSelectorProps {
  value: UserRole;
  onChange: (role: UserRole) => void;
}

const roles: { value: UserRole; label: string; description: string }[] = [
  {
    value: "captain",
    label: "Captain",
    description: "Post gigs & find crew",
  },
  {
    value: "crew",
    label: "Yachtie",
    description: "Find work & get hired",
  },
];

export function RoleSelector({ value, onChange }: RoleSelectorProps) {
  return (
    <div className="space-y-2">
      <span className="block text-sm font-medium text-navy-900">I am a…</span>
      <div className="grid grid-cols-2 gap-3">
        {roles.map((role) => {
          const isSelected = value === role.value;

          return (
            <button
              key={role.value}
              type="button"
              onClick={() => onChange(role.value)}
              className={cn(
                "rounded-xl border px-4 py-3.5 text-left transition",
                isSelected
                  ? "border-navy-700 bg-navy-900 text-white shadow-md shadow-navy-900/20"
                  : "border-slate-200 bg-white text-navy-900 hover:border-navy-600/30 hover:bg-slate-50",
              )}
            >
              <span className="block text-sm font-semibold">{role.label}</span>
              <span
                className={cn(
                  "mt-0.5 block text-xs",
                  isSelected ? "text-slate-300" : "text-slate-500",
                )}
              >
                {role.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
