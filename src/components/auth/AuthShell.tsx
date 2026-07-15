import Link from "next/link";
import { cn } from "@/lib/utils";

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}

export function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="flex min-h-screen">
      {/* Brand panel — hidden on mobile */}
      <div className="relative hidden w-1/2 overflow-hidden bg-navy-900 lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(44,82,130,0.5)_0%,_transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(212,175,55,0.1)_0%,_transparent_50%)]" />
        </div>

        <div className="relative p-10 xl:p-14">
          <Link href="/" className="group inline-flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold-500/10 ring-1 ring-gold-400/30 transition group-hover:bg-gold-500/20">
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
              </svg>
            </span>
            <span className="text-xl font-semibold tracking-tight text-white">
              Yachtie<span className="text-gold-400">Gig</span>
            </span>
          </Link>
        </div>

        <div className="relative px-10 pb-16 xl:px-14">
          <blockquote className="max-w-md">
            <p className="text-2xl leading-snug font-light text-white xl:text-3xl">
              &ldquo;The finest crew marketplace on the water.&rdquo;
            </p>
            <footer className="mt-6 text-sm text-slate-400">
              Connect with elite yacht professionals worldwide.
            </footer>
          </blockquote>

          <div className="mt-10 flex gap-6 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
              Verified profiles
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
              Secure payments
            </span>
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex w-full flex-col lg:w-1/2">
        <div className="flex items-center justify-between p-6 lg:hidden">
          <Link href="/" className="text-lg font-semibold text-navy-900">
            Yachtie<span className="text-gold-500">Gig</span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <h1 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                {title}
              </h1>
              <p className="mt-2 text-sm text-slate-500 sm:text-base">{subtitle}</p>
            </div>

            {children}

            <div className={cn("mt-8 text-center text-sm text-slate-500")}>{footer}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
