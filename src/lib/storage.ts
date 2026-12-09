// Profile photos live in a public Supabase Storage bucket ("avatars"). Only the server writes to it,
// using the service key, so there are no client upload policies. Photos appear only when both settings exist.
export const photosEnabled = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
export const MAX_PHOTO_BYTES = 4 * 1024 * 1024; // Vercel rejects request bodies over about 4.5 MB

function detect(b: Uint8Array): string | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  const text = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  if (text(0, 4) === "RIFF" && text(8, 12) === "WEBP") return "image/webp";
  return null;
}

/** Checks the real file type (not the name), stores it as one file per person, and returns its public URL. */
export async function uploadAvatar(userId: string, bytes: Uint8Array): Promise<string> {
  const type = detect(bytes);
  if (!type) throw new Error("Not a JPG, PNG or WebP");
  const base = process.env.SUPABASE_URL!.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const response = await fetch(`${base}/storage/v1/object/avatars/${userId}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, apikey: key, "Content-Type": type, "x-upsert": "true" },
    body: new Blob([new Uint8Array(bytes)], { type }),
  });
  if (!response.ok) throw new Error(`Upload failed: ${response.status}`);
  return `${base}/storage/v1/object/public/avatars/${userId}?v=${Date.now()}`;
}
