export type Rgb = [number, number, number];

const clamp01 = (t: number): number => (t < 0 ? 0 : t > 1 ? 1 : t);

export function interpolateRgb(a: Rgb, b: Rgb, t: number): Rgb {
  const k = clamp01(t);
  return [
    Math.round(a[0] + (b[0] - a[0]) * k),
    Math.round(a[1] + (b[1] - a[1]) * k),
    Math.round(a[2] + (b[2] - a[2]) * k),
  ];
}

const STOPS: Rgb[] = [
  [51, 255, 0], // green
  [34, 224, 255], // cyan
  [255, 176, 0], // amber
  [255, 77, 216], // magenta
];

export function accentAt(p: number): Rgb {
  const x = clamp01(p) * (STOPS.length - 1); // 0..3
  const i = Math.min(Math.floor(x), STOPS.length - 2);
  return interpolateRgb(STOPS[i], STOPS[i + 1], x - i);
}

export function rgbTriplet(c: Rgb): string {
  return `${c[0]} ${c[1]} ${c[2]}`;
}

// Darken an accent for chrome (borders, dividers, muted text) so those
// surfaces travel color with the accent instead of staying a fixed green.
export function dimRgb(c: Rgb, factor: number): Rgb {
  return [Math.round(c[0] * factor), Math.round(c[1] * factor), Math.round(c[2] * factor)];
}
