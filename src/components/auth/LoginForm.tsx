"use client";

import Link from "next/link";
import { useActionState } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { login } from "@/app/(auth)/actions";

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, {});

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to manage your gigs, crew listings, and bookings."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-semibold text-navy-700 hover:text-navy-900">
            Sign up
          </Link>
        </>
      }
    >
      <form action={formAction} className="space-y-5">
        {state.error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {state.error}
          </div>
        )}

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
          autoComplete="current-password"
          placeholder="••••••••"
          required
        />

        <Button type="submit" isLoading={isPending}>
          Sign in
        </Button>
      </form>
    </AuthShell>
  );
}
