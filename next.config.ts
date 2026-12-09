import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Photos are shrunk in the browser first, so uploads stay small; this only lifts the 1 MB default.
  experimental: { serverActions: { bodySizeLimit: "5mb" } },

  // Tailwind v4 runs through its Turbopack loader (set up by create-next-app; there is no postcss config).
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // Private-group phase: keep the whole site out of search indexes.
  // (Also set in src/app/layout.tsx metadata and src/app/robots.ts.)
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
};

export default nextConfig;
