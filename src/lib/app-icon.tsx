import { ImageResponse } from "next/og";

// PLACEHOLDER mark until the wordmark is designed: Ink Navy tile, Soft Cream "S".
// No location pins, no hearts (docs/brand-identity.md).
export function appIcon(size: number, { maskable = false }: { maskable?: boolean } = {}) {
  // Maskable icons get cropped to a circle/squircle, so keep the glyph inside the central 80%.
  const glyph = Math.round(size * (maskable ? 0.5 : 0.62));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#172b4d",
          color: "#fff7ed",
          fontSize: glyph,
          fontWeight: 700,
          borderRadius: maskable ? 0 : Math.round(size * 0.22),
        }}
      >
        S
      </div>
    ),
    { width: size, height: size },
  );
}
