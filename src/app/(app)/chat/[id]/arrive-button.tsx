"use client";

import { useState, useTransition } from "react";
import { copy } from "@/lib/copy";
import { secondaryButton } from "@/components/ui";
import { arriveAtVenue } from "../../people-actions";

// Asked for only when tapped, never in the background.
export function ArriveButton({ activityId }: { activityId: string }) {
  const [message, setMessage] = useState<string | null>(null);
  const [pending, start] = useTransition();

  function arrive() {
    setMessage(null);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        start(async () => {
          const result = await arriveAtVenue(activityId, { latitude: coords.latitude, longitude: coords.longitude });
          setMessage(result.ok ? copy.safety.arrivedOk : copy.safety.arrivedFar);
        }),
      () => setMessage(copy.safety.arrivedDenied),
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <button type="button" onClick={arrive} disabled={pending} className={secondaryButton}>{copy.safety.arrive}</button>
      <p className="text-sm text-muted">{copy.safety.arriveHelp}</p>
      {message && <p role="status">{message}</p>}
    </div>
  );
}
