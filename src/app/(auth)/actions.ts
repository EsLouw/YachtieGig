"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isProfileComplete } from "@/lib/onboarding";
import type { AuthFormState } from "@/types";

export async function login(
  _prevState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    const message = error.message.toLowerCase();

    if (
      message.includes("invalid login credentials") ||
      message.includes("invalid credentials")
    ) {
      return {
        error:
          "Invalid email or password. If you just signed up, your account may not be confirmed yet — check Supabase → Authentication → Users and confirm the user has a “Confirmed at” date. You can also disable “Confirm email” under Sign In / Providers → Email for development, then sign up again with a new email.",
      };
    }

    if (message.includes("email not confirmed")) {
      return {
        error:
          "Please confirm your email before logging in. Check your inbox, or confirm the user manually in Supabase → Authentication → Users.",
      };
    }

    return { error: error.message };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile || !isProfileComplete(profile)) {
    redirect("/onboarding");
  }

  redirect(profile.role === "captain" ? "/crew" : "/dashboard");
}

export async function signup(
  _prevState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const fullName = formData.get("full_name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const role = formData.get("role") as string;

  if (!fullName || !email || !password || !role) {
    return { error: "All fields are required." };
  }

  if (role !== "captain" && role !== "crew") {
    return { error: "Please select a valid role." };
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role,
      },
    },
  });

  if (error) {
    const message = error.message.toLowerCase();

    if (message.includes("rate limit")) {
      return {
        error:
          "Supabase’s email send limit was reached (2 emails/hour on the built-in provider). For development, disable email confirmation in Supabase → Authentication → Sign In / Providers → Email, then try again in about an hour — or use a different test email.",
      };
    }

    if (message.includes("signups") && message.includes("disabled")) {
      return {
        error:
          "Email signups are turned off in Supabase. Go to Authentication → Sign In / Providers → Email and enable the Email provider and new user signups. Also check Authentication → Settings → “Allow new users to sign up” is enabled.",
      };
    }

    return { error: error.message };
  }

  if (data.user && !data.session) {
    return {
      success: "Check your email to confirm your account, then log in.",
    };
  }

  redirect("/onboarding");
}
