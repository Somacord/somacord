// Shared look for cards, tags and buttons, adapted from the owner's UI kit.
// blue-strong, not Electric Blue, carries white text: Electric Blue fails contrast at this size.

export const card = "rounded-2xl border border-border bg-surface p-5 shadow-card";
export const primaryButton =
  "min-h-14 w-full rounded-full bg-blue-strong px-5 text-base font-semibold text-white disabled:opacity-60";
export const secondaryButton = "min-h-14 w-full rounded-full border border-border bg-surface px-5 font-semibold";
export const input = "min-h-12 w-full rounded-xl border border-border bg-surface px-4";
export const pill = (on: boolean) =>
  `min-h-11 rounded-full border px-4 text-sm font-semibold ${on ? "border-navy bg-navy text-white" : "border-border bg-surface text-muted"}`;

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="inline-block rounded-full bg-invite-bg px-3 py-1 text-xs font-bold text-navy">{children}</span>;
}

/** Initials stand in until profile photos exist. */
export function Avatar({ name }: { name: string }) {
  return (
    <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cream text-sm font-bold">
      {name.slice(0, 1).toUpperCase()}
    </span>
  );
}
