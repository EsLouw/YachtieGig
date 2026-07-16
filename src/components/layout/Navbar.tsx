import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { cn } from "@/lib/utils";
import { NavbarBrand } from "@/components/layout/NavbarBrand";
import { NavbarLinks, type NavbarLink } from "@/components/layout/NavbarLinks";
import type { UserRole } from "@/types";

const publicNavLinks: NavbarLink[] = [
  { label: "Find Work", href: "/gigs" },
  { label: "Find Crew", href: "/crew" },
];

function getRoleNavLinks(role: UserRole, userId: string): NavbarLink[] {
  if (role === "crew") {
    return [
      { label: "Find Work", href: "/gigs" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "My Profile", href: `/crew/${userId}` },
    ];
  }

  return [
    { label: "Find Crew", href: "/crew" },
    { label: "Post a Gig", href: "/gigs/new" },
    { label: "Dashboard", href: "/dashboard" },
  ];
}

interface NavbarProps {
  className?: string;
}

export async function Navbar({ className }: NavbarProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let navLinks = publicNavLinks;

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role === "crew" || profile?.role === "captain") {
      navLinks = getRoleNavLinks(profile.role, user.id);
    }
  }

  const homeHref = user ? "/dashboard" : "/";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy-900/80 backdrop-blur-md",
        className,
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        <NavbarBrand homeHref={homeHref} />

        <NavbarLinks links={navLinks} />

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {!user && (
            <>
              <Link
                href="/login"
                className="hidden rounded-lg px-4 py-2 text-sm font-medium text-slate-200 transition hover:text-gold-400 sm:inline-flex"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-900 transition hover:bg-gold-400 sm:px-5 sm:py-2.5"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
