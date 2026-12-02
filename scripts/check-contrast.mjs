// WCAG 2.x contrast check for the design tokens in src/app/globals.css.
// Usage: node scripts/check-contrast.mjs
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// [label, foreground, background, minimum] — 4.5 for body text, 3 for large text / UI.
const pairs = [
  ["Ink Navy on Cream", "#172B4D", "#FFF7ED", 4.5],
  ["Ink Navy on White", "#172B4D", "#FFFFFF", 4.5],
  ["Slate on Cream", "#526174", "#FFF7ED", 4.5],
  ["Slate on White", "#526174", "#FFFFFF", 4.5],
  ["Electric Blue on White (small text)", "#3B82F6", "#FFFFFF", 4.5],
  ["Electric Blue on Cream (small text)", "#3B82F6", "#FFF7ED", 4.5],
  ["Electric Blue on White (UI / large)", "#3B82F6", "#FFFFFF", 3],
  ["White on Electric Blue (button label)", "#FFFFFF", "#3B82F6", 4.5],
  ["Ink Navy on Electric Blue (button label)", "#172B4D", "#3B82F6", 4.5],
  ["Blue Strong on White", "#1D4ED8", "#FFFFFF", 4.5],
  ["Blue Strong on Cream", "#1D4ED8", "#FFF7ED", 4.5],
  ["White on Blue Strong (button label)", "#FFFFFF", "#1D4ED8", 4.5],
  ["Coral on Cream (accent, UI only)", "#FF6B5A", "#FFF7ED", 3],
  ["Ink Navy on Coral (label)", "#172B4D", "#FF6B5A", 4.5],
  ["Success text on success bg", "#166534", "#DCFCE7", 4.5],
  ["Warning text on warning bg", "#92400E", "#FEF3C7", 4.5],
  ["Error text on error bg", "#B91C1C", "#FEE2E2", 4.5],
  ["Verification text on verification bg", "#0F766E", "#CCFBF1", 4.5],
];

let failed = 0;
for (const [label, fg, bg, min] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${r.toFixed(2).padStart(5)}:1  (need ${min})  ${label}`);
}
process.exit(failed ? 1 : 0);
