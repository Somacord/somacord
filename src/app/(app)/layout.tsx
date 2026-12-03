import { requireUser } from "@/lib/auth";
import { BottomNav } from "@/components/bottom-nav";

// Everything under (app) requires a signed-in, still-invited user.
export default async function AppLayout({ children }: LayoutProps<"/">) {
  await requireUser();
  return (
    <>
      {/* Bottom padding keeps content clear of the fixed nav (56px) plus the home bar. */}
      <div className="flex flex-1 flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] pt-[env(safe-area-inset-top)]">
        {children}
      </div>
      <BottomNav />
    </>
  );
}
