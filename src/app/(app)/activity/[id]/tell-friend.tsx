"use client";

import { useState } from "react";
import { copy } from "@/lib/copy";
import { secondaryButton } from "@/components/ui";

// Opens the phone's own share sheet. Somacord sends nothing and never learns who the friend is.
export function TellFriend({ text }: { text: string }) {
  const [message, setMessage] = useState<string | null>(null);

  async function share() {
    setMessage(null);
    try {
      if (navigator.share) {
        await navigator.share({ text });
      } else {
        await navigator.clipboard.writeText(text);
        setMessage(copy.activity.copied);
      }
    } catch (error) {
      // Closing the share sheet is not a failure.
      if ((error as Error).name !== "AbortError") setMessage(copy.activity.shareFailed);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button type="button" onClick={share} className={secondaryButton}>
        {copy.activity.tellFriend}
      </button>
      {message && <p role="status" className="text-muted">{message}</p>}
    </div>
  );
}
