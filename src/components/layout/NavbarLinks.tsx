"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export interface NavbarLink {
  label: string;
  href: string;
}

function isNavLinkActive(pathname: string, href: string): boolean {
  // Prevent /crew matching /crew/[id] and /gigs matching /gigs/new
  if (href === "/gigs") return pathname === "/gigs";
  if (href === "/crew") return pathname === "/crew";
  return pathname === href;
}

interface NavbarLinksProps {
  links: NavbarLink[];
}

export function NavbarLinks({ links }: NavbarLinksProps) {
  const pathname = usePathname();

  return (
    <div className="flex min-w-0 flex-1 items-center justify-end gap-3 sm:gap-6 md:justify-center md:gap-8">
      {links.map((link) => {
        const isActive = isNavLinkActive(pathname, link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative shrink-0 pb-0.5 text-xs font-medium transition-colors duration-200 sm:text-sm",
              isActive
                ? "text-gold-400 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-gold-400"
                : "text-slate-200 hover:text-gold-400",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}
