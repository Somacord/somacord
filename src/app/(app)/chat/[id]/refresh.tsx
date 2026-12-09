"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Checks for new messages every few seconds while the chat is on screen. */
export function Refresh() {
  const router = useRouter();
  useEffect(() => {
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, 5000);
    return () => clearInterval(timer);
  }, [router]);
  return null;
}
