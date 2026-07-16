"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavbarBrandProps {
  homeHref: "/" | "/dashboard";
}

export function NavbarBrand({ homeHref }: NavbarBrandProps) {
  const pathname = usePathname();
  const isHome = pathname === homeHref;

  return (
    <Link
      href={homeHref}
      aria-label={homeHref === "/" ? "YachtieGig home" : "YachtieGig dashboard"}
      className={cn(
        "group flex shrink-0 items-center gap-2.5 rounded-lg transition-colors duration-200",
        "hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400",
      )}
    >
      <span
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-lg ring-1 transition",
          isHome
            ? "bg-gold-500/20 ring-gold-400/50"
            : "bg-gold-500/10 ring-gold-400/30 group-hover:bg-gold-500/20 group-hover:ring-gold-400/40",
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5 text-gold-400"
          aria-hidden="true"
        >
          <path
            d="M4 18h16M6 14l6-8 6 8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 6v12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="text-lg font-semibold tracking-tight text-white transition group-hover:text-white/90">
        Yachtie<span className="text-gold-400 group-hover:text-gold-300">Gig</span>
      </span>
    </Link>
  );
}
