/** The page colour #E2E0DB as the WebGL clear colour (0–1); keep it equal to --page in tokens.css */
export const PAGE_RGB: [number, number, number] = [226 / 255, 224 / 255, 219 / 255];
export const PAGE = "#E2E0DB";

/** The accent: the shutter's needle and the focus peak */
export const RED = "#FF4A3D";

/** Each card's face (bg) and ink (fg); the ink also tints its labels, ticks and gauges at lower alphas */
export const SHUTTER = { bg: "#18171C", fg: "#F2F0EB" };
export const APERTURE = { bg: "#F4F2ED", fg: "#18171C" };
export const ISO = { bg: "#283121", fg: "#EDF0E4" };
export const WHITE_BALANCE = { bg: "#DCD3C4", fg: "#1B1A16" };
export const FOCUS = { bg: "#1D2830", fg: "#E8EEF1" };

/** The aperture's iris and the light edges of its blades */
export const IRIS = "#1E1D23";
export const BLADE_EDGE = "rgba(255,255,255,.13)";

/** The white balance strip runs from cool to warm (RGB 0–255) */
export const COOL = [92, 122, 150];
export const WARM = [196, 128, 64];

/** "#RRGGBB" and an alpha → "rgba(r,g,b,a)" */
export function rgba(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}
