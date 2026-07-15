"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { RoleSelector } from "@/components/auth/RoleSelector";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { signup } from "@/app/(auth)/actions";
import type { UserRole } from "@/types";

interface SignupFormProps {
  initialRole: UserRole;
}

export function SignupForm({ initialRole }: SignupFormProps) {
  const [role, setRole] = useState<UserRole>(initialRole);
  const [state, formAction, isPending] = useActionState(signup, {});

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join the premium marketplace for yacht crew and day work."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-navy-700 hover:text-navy-900">
            Log in
          </Link>
        </>
      }
    >
      {state.success ? (
        <div className="rounded-xl border border-navy-700/20 bg-navy-900/5 px-5 py-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/15">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-6 w-6 text-gold-500"
              aria-hidden="true"
            >
              <path
                d="M4 4h16v16H4V4zm4 8l3 3 6-6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <p className="text-sm font-medium text-navy-900">{state.success}</p>
          <Link
            href="/login"
            className="mt-4 inline-block text-sm font-semibold text-navy-700 hover:text-navy-900"
          >
            Go to login →
          </Link>
        </div>
      ) : (
        <form action={formAction} className="space-y-5">
          {state.error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {state.error}
            </div>
          )}

          <RoleSelector value={role} onChange={setRole} />
          <input type="hidden" name="role" value={role} />

          <Input
            label="Full name"
            name="full_name"
            type="text"
            autoComplete="name"
            placeholder="James Mitchell"
            required
          />

          <Input
            label="Email address"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />

          <Input
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="Minimum 8 characters"
            minLength={8}
            required
          />

          <Button type="submit" isLoading={isPending}>
            Create account
          </Button>

          <p className="text-center text-xs leading-relaxed text-slate-400">
            By signing up, you agree to our{" "}
            <Link href="/terms" className="underline hover:text-slate-600">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline hover:text-slate-600">
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      )}
    </AuthShell>
  );
}
