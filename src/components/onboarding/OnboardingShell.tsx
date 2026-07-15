import Link from "next/link";

interface OnboardingShellProps {
  role: "captain" | "crew";
  fullName: string | null;
  children: React.ReactNode;
}

export function OnboardingShell({ role, fullName, children }: OnboardingShellProps) {
  const isCaptain = role === "captain";

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="text-lg font-semibold text-navy-900">
            Yachtie<span className="text-gold-500">Gig</span>
          </Link>
          <span className="rounded-full bg-gold-500/10 px-3 py-1 text-xs font-semibold text-gold-600 ring-1 ring-gold-400/20">
            {isCaptain ? "Captain" : "Yachtie"} onboarding
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8">
          <p className="text-sm font-semibold tracking-wide text-gold-600 uppercase">
            Step 1 of 1
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
            {isCaptain ? "Set up your vessel" : "Build your crew profile"}
          </h1>
          <p className="mt-3 text-base text-slate-500">
            {fullName ? `Welcome, ${fullName}. ` : ""}
            {isCaptain
              ? "Add your yacht details so you can start browsing and hiring crew."
              : "Complete your listing so captains can discover you on the crew directory."}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
