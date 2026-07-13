const clamp01 = (t: number): number => (t < 0 ? 0 : t > 1 ? 1 : t);

export function zoneParams(p: number): { connect: number; swirl: number } {
  const x = clamp01(p);
  // connect: base 165, humps up toward ~230 mid-page, eases back toward 165 near the bottom.
  const connect = 165 + Math.sin(x * Math.PI) * 65;
  const swirl = x * x * 0.06;
  return { connect, swirl };
}

export function clearAlpha(velocity: number): number {
  const a = 1 - Math.min(velocity, 1) * 0.75; // velocity ~0..1 → alpha 1..0.25
  return a < 0.25 ? 0.25 : a;
}
