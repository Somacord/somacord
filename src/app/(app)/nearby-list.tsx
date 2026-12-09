"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { copy } from "@/lib/copy";
import type { Card } from "@/lib/activities";
import { loadNearby } from "./actions";

export function NearbyList({ initial }: { initial: Card[] }) {
  // null until location is shared; until then show the latest server list.
  const [located, setLocated] = useState<Card[] | null>(null);
  const [blocked, setBlocked] = useState(false);
  const [pending, start] = useTransition();
  const cards = located ?? initial;

  // Location is asked for only when the person taps the button, never on page load.
  function showDistances() {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        start(async () => {
          setLocated(await loadNearby({ latitude: coords.latitude, longitude: coords.longitude }));
        }),
      () => setBlocked(true),
    );
  }

  if (cards.length === 0) {
    return (
      <div className="rounded-2xl bg-surface p-5">
        <p className="text-lg font-semibold">{copy.nearby.emptyTitle}</p>
        <p className="mt-1 text-muted">{copy.nearby.emptyBody}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {!located && (
        <>
          <button type="button" onClick={showDistances} disabled={pending} className="min-h-11 self-start font-semibold text-blue-strong">
            {copy.activity.useLocation}
          </button>
          {blocked && <p className="text-sm text-muted">{copy.states.locationNeeded}</p>}
        </>
      )}
      <ul className="flex flex-col gap-3">
        {cards.map((card) => (
          <li key={card.id}>
            <Link href={`/activity/${card.id}`} className="block rounded-2xl bg-surface p-5">
              <p className="text-lg font-semibold">{card.title}</p>
              <p className="text-muted">{card.who} · {card.time}</p>
              <p className="text-muted">{card.place}</p>
              {card.distance && <p className="text-muted">{card.distance}</p>}
              <p className="mt-2 font-semibold text-blue-strong">{copy.nearby.cardAction}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
