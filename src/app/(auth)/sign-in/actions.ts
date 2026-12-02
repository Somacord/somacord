"use server";

import { redirect } from "next/navigation";
import { signIn } from "@/lib/auth";
import { isEmailAllowed, looksLikeEmail, normalizeEmail } from "@/lib/allowlist";
import { copy } from "@/lib/copy";

export type SignInState = { error?: string };

export async function requestSignIn(_prev: SignInState, formData: FormData): Promise<SignInState> {
  const email = normalizeEmail(String(formData.get("email") ?? ""));
  if (!looksLikeEmail(email)) return { error: copy.signIn.invalidEmail };

  // Only invited emails get a link, but everyone sees the same confirmation page,
  // so the screen can't be used to find out who is on the list.
  if (await isEmailAllowed(email)) {
    try {
      await signIn("resend", { email, redirect: false });
    } catch (error) {
      console.error("Sign-in email failed", error);
    }
  }
  redirect("/sign-in/check-email");
}
