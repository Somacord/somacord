"use client";

import { useActionState } from "react";
import { requestSignIn, type SignInState } from "./actions";
import { copy } from "@/lib/copy";

export function SignInForm() {
  const [state, action, pending] = useActionState<SignInState, FormData>(requestSignIn, {});

  return (
    <form action={action} className="flex flex-col gap-4">
      <label htmlFor="email" className="text-sm font-medium">
        {copy.signIn.emailLabel}
      </label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        required
        placeholder={copy.signIn.emailPlaceholder}
        aria-describedby={state.error ? "email-error" : undefined}
        className="h-12 rounded-xl border border-slate/40 bg-surface px-4 text-base text-foreground placeholder:text-muted focus:border-blue-strong focus:outline-2 focus:outline-offset-2 focus:outline-blue"
      />
      {state.error && (
        <p id="email-error" role="alert" className="rounded-lg bg-error-bg px-3 py-2 text-sm text-error">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="h-12 rounded-xl bg-blue-strong px-5 text-base font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue disabled:opacity-60"
      >
        {copy.signIn.action}
      </button>
    </form>
  );
}
