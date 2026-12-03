import { appIcon } from "@/lib/app-icon";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS home-screen icon. iOS rounds the corners itself, so fill the whole square.
export default function AppleIcon() {
  return appIcon(180, { maskable: true });
}
