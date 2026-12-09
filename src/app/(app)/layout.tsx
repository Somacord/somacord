import { requireUser } from "@/lib/auth";
import { BottomNav } from "@/components/bottom-nav";
import { copy } from "@/lib/copy";

// Everything under (app) requires a signed-in, still-invited user.
export default async function AppLayout({ children }: LayoutProps<"/">) {
  await requireUser();
  return (
    <>
      {/* Bottom padding keeps content clear of the fixed nav (56px) plus the home bar. */}
      <div className="flex flex-1 flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] pt-[env(safe-area-inset-top)]">
        <header className="mx-auto flex w-full max-w-md items-center justify-between px-4 pt-5">
          <span className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
            <span aria-hidden="true" className="size-3 rounded-full bg-coral" />
            {copy.brand.name}
          </span>
          <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted">
            {copy.header.earlyTest}
          </span>
        </header>
        {children}
      </div>
      <BottomNav />
    </>
  );
}
