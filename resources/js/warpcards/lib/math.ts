export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Cubic in-out: the carousel's moves */
export const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** Cubic out, clamped to 0–1: rolls and the gauges' glides */
export const eo = (x: number) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);

/** Smoothstep from a to b: the white balance and focus counts */
export const sm = (a: number, b: number, x: number) => {
  x = clamp((x - a) / (b - a), 0, 1);
  return x * x * (3 - 2 * x);
};
