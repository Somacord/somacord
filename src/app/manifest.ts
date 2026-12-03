import type { MetadataRoute } from "next";
import { copy } from "@/lib/copy";

// Lets people add Somacord to the home screen. The site stays noindex (see layout.tsx, robots.ts, next.config.ts).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: copy.brand.name,
    short_name: copy.brand.name,
    description: copy.brand.promise,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#fff7ed",
    theme_color: "#fff7ed",
    icons: [
      { src: "/pwa-icons/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/pwa-icons/512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/pwa-icons/512-maskable", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
