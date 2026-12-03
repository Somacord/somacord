import { appIcon } from "@/lib/app-icon";

const sizes: Record<string, [number, boolean]> = {
  "192": [192, false],
  "512": [512, false],
  "512-maskable": [512, true],
};

export async function GET(_req: Request, ctx: RouteContext<"/pwa-icons/[size]">) {
  const { size } = await ctx.params;
  const entry = sizes[size];
  if (!entry) return new Response("Not found", { status: 404 });
  return appIcon(entry[0], { maskable: entry[1] });
}
