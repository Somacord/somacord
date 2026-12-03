"use server";

import { signIn } from "@/lib/auth";

// Starts Google sign-in. The invite check happens in the Auth.js signIn callback (src/lib/auth.ts).
export async function signInWithGoogle() {
  await signIn("google", { redirectTo: "/" });
}
