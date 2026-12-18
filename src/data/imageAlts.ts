/** Descriptive alt text for pictures, keyed by path. Falls back to a generic label. */
export const IMAGE_ALTS: Record<string, string> = {
  '/screenshots/mechmyday/parts.webp': 'MechMyDay parts list: exact-fit ignition coils and spark plugs with prices and fit checks',
  '/screenshots/mechmyday/3d-coil.webp': '3D repair guide close-up: removing the ignition coil, with labelled steps',
  '/screenshots/mechmyday/3d-exploded.webp': '3D repair guide: the engine bay with the cover lifted and parts labelled',
  '/screenshots/hunter/plan.webp': 'Hunter day plan: a timeline of the day with finished tasks ticked off',
  '/screenshots/hunter/2-levelup.webp': 'Hunter level-up moment after finishing a quest',
  '/screenshots/hunter/today.webp': 'Hunter Today screen with habits and the day’s schedule',
  '/screenshots/hunter/3-hero-desktop.webp': 'Hunter hero page with rank art and four stats',
  '/screenshots/hunter/5-shop-desktop.webp': 'Hunter reward shop where points buy real-life rewards',
  '/screenshots/hunter/rank-s.webp': 'Hunter S-rank character art',
  '/screenshots/panda/panda.png': 'Panda’s pixel-art faces',
};

export function altFor(src: string, fallback: string): string {
  return IMAGE_ALTS[src] ?? fallback;
}
