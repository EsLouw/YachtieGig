import Link from "next/link";
import { cn } from "@/lib/utils";

interface BackToDashboardProps {
  className?: string;
}

export function BackToDashboard({ className }: BackToDashboardProps) {
  return (
    <Link
      href="/dashboard"
      className={cn(
        "group inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-4 py-2.5 text-sm font-semibold text-navy-700 shadow-sm transition",
        "hover:border-gold-400/40 hover:bg-slate-50 hover:text-navy-900 hover:shadow-md",
        className,
      )}
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="h-4 w-4 text-gold-500 transition group-hover:-translate-x-0.5"
        aria-hidden="true"
      >
        <path
          d="M12.5 15L7.5 10l5-5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Back to Dashboard
    </Link>
  );
}
