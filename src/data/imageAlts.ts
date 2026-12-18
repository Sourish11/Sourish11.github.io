/** Descriptive alt text for pictures, keyed by path. Falls back to a generic label. */
export const IMAGE_ALTS: Record<string, string> = {
  '/screenshots/mechmyday/app-3up.webp': 'MechMyDay on a phone: talk about the problem, get a fix-it-yourself recommendation with prices, and see your three options',
  '/screenshots/mechmyday/app-2up.webp': 'MechMyDay home screen and an example recommendation: fix it yourself for $55–200 instead of $160–380 at a mechanic',
  '/screenshots/coop-tracker/p2.webp': 'coop-tracker job page summarizing what an employer is really looking for',
  '/screenshots/bindery/p1.webp': 'bindery library of books with reading progress',
  '/screenshots/hunter/plan.webp': 'Hunter day plan: a timeline of the day with finished tasks ticked off',
  '/screenshots/hunter/2-levelup.webp': 'Hunter level-up moment after finishing a quest',
  '/screenshots/hunter/3-hero-desktop.webp': 'Hunter hero page with rank art and four stats',
  '/screenshots/hunter/rank-s.webp': 'Hunter S-rank character art',
  '/screenshots/panda/panda.webp': 'Panda’s pixel-art faces',
};

export function altFor(src: string, fallback: string): string {
  return IMAGE_ALTS[src] ?? fallback;
}
