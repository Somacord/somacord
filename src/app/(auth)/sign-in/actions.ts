"use server";

import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { signIn } from "@/lib/auth";

// Starts Google sign-in. The invite check happens in the Auth.js signIn callback (src/lib/auth.ts).
export async function signInWithGoogle() {
  await signIn("google", { redirectTo: "/" });
}

export async function signInWithEmail(form: FormData) {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  try {
    await signIn("resend", { email, redirectTo: "/" });
  } catch (error) {
    // Redirects are thrown too; only handle sign-in failures.
    if (error instanceof AuthError) redirect(`/sign-in?error=${error.type}`);
    throw error;
  }
}
