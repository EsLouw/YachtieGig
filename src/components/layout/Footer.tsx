import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm text-slate-500">
          &copy; {new Date().getFullYear()} YachtieGig. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-slate-500">
          <Link href="/privacy" className="transition hover:text-navy-700">
            Privacy
          </Link>
          <Link href="/terms" className="transition hover:text-navy-700">
            Terms
          </Link>
          <Link href="/contact" className="transition hover:text-navy-700">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
