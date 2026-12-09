"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { copy } from "@/lib/copy";
import { Avatar, Tag, card as cardStyle } from "@/components/ui";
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
      <div className={cardStyle}>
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
            <Link href={`/activity/${card.id}`} className={`block ${cardStyle}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Tag>{card.title}</Tag>
                <span className="text-sm font-semibold">{card.time}</span>
              </div>
              <h2 className="mt-3 text-lg font-bold">{card.venue}</h2>
              <p className="text-sm text-muted">{[card.neighborhood, card.distance].filter(Boolean).join(" · ")}</p>
              {card.group && <p className="mt-1 text-sm font-semibold">{copy.nearby.openTable(card.spots)}</p>}
              {card.note && <p className="mt-3 break-words rounded-xl bg-cream px-3 py-2 text-sm">{card.note}</p>}
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-3">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <Avatar name={card.who} image={card.photo} />
                  {card.who}
                </span>
                <span className="rounded-full bg-blue-strong px-4 py-2 text-sm font-semibold text-white">{copy.nearby.cardAction}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
