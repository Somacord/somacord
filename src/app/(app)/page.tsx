import { requireUser } from "@/lib/auth";
import { nearbyCards } from "@/lib/activities";
import { copy } from "@/lib/copy";
import { NearbyList } from "./nearby-list";

export default async function HomePage() {
  const user = await requireUser();
  const cards = await nearbyCards(user.id, null);
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-3xl font-bold">{copy.nearby.heading}</h1>
      <p className="text-muted">{copy.nearby.supporting}</p>
      <NearbyList initial={cards} />
    </main>
  );
}
