"use client";

import { useState, useTransition } from "react";
import { copy } from "@/lib/copy";
import { secondaryButton } from "@/components/ui";
import { uploadPhoto } from "../people-actions";

// Phone photos are large, so shrink to 800 px JPEG before sending.
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 800 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("no image"))), "image/jpeg", 0.85),
  );
}

export function PhotoField() {
  const [message, setMessage] = useState<string | null>(null);
  const [pending, start] = useTransition();

  function choose(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setMessage(null);
    start(async () => {
      try {
        const form = new FormData();
        form.set("photo", await shrink(file), "photo.jpg");
        const result = await uploadPhoto(form);
        setMessage(result.ok ? copy.profile.photoSaved : copy.profile.photoFailed);
      } catch {
        setMessage(copy.profile.photoFailed);
      }
    });
  }

  return (
    <div className="flex flex-col gap-2">
      <label className={`${secondaryButton} flex cursor-pointer items-center justify-center ${pending ? "opacity-60" : ""}`}>
        {copy.profile.photoLabel}
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={choose} disabled={pending} className="sr-only" />
      </label>
      {message && <p role="status" className="text-sm text-muted">{message}</p>}
    </div>
  );
}
