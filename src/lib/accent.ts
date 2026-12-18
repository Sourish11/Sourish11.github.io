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

function sampleStops(stops: Rgb[], p: number): Rgb {
  const x = clamp01(p) * (stops.length - 1);
  const i = Math.min(Math.floor(x), stops.length - 2);
  return interpolateRgb(stops[i], stops[i + 1], x - i);
}

const STOPS: Rgb[] = [
  [51, 255, 0], // green
  [34, 224, 255], // cyan
  [255, 176, 0], // amber
  [255, 77, 216], // magenta
];

// Secondary route: the same palette rotated two stops, so the secondary accent
// is always a contrasting hue to the primary and never converges with it. Starts
// amber (matching the resting hero tagline) and travels amber→magenta→green→cyan.
const SECONDARY_STOPS: Rgb[] = [
  [255, 176, 0], // amber
  [255, 77, 216], // magenta
  [51, 255, 0], // green
  [34, 224, 255], // cyan
];

export function accentAt(p: number): Rgb {
  return sampleStops(STOPS, p);
}

export function secondaryAt(p: number): Rgb {
  return sampleStops(SECONDARY_STOPS, p);
}

export function rgbTriplet(c: Rgb): string {
  return `${c[0]} ${c[1]} ${c[2]}`;
}

// Darken an accent for chrome (borders, dividers, muted text) so those
// surfaces travel color with the accent instead of staying a fixed green.
// Readable secondary text: the accent mixed toward a neutral gray, keeping its
// hue while staying above 4.5:1 contrast on pure black at every stop.
export function mutedRgb(c: Rgb): Rgb {
  return [0, 1, 2].map((i) => Math.round(c[i] * 0.45 + 150 * 0.55)) as Rgb;
}

export function dimRgb(c: Rgb, factor: number): Rgb {
  return [Math.round(c[0] * factor), Math.round(c[1] * factor), Math.round(c[2] * factor)];
}
