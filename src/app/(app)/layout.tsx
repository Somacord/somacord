import { requireUser } from "@/lib/auth";

// Everything under (app) requires a signed-in, still-invited user.
export default async function AppLayout({ children }: LayoutProps<"/">) {
  await requireUser();
  return <>{children}</>;
}
