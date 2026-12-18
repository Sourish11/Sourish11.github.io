/** Descriptive alt text for pictures, keyed by path. Falls back to a generic label. */
export const IMAGE_ALTS: Record<string, string> = {
  '/screenshots/bindery/library-light.webp': 'bindery library: today’s reading goals, books in progress with covers, and a weekly reading streak',
  '/screenshots/bindery/library-dark.webp': 'bindery library in dark mode with reading progress and a 6-day streak',
  '/screenshots/coop-tracker/pipeline.webp': 'coop-tracker pipeline of co-op applications from saved to offer (sample data)',
  '/screenshots/coop-tracker/job-insight.webp': 'coop-tracker job page summarizing what the employer is really looking for (sample data)',
  '/screenshots/whereditgo/home.webp': 'whereditgo home: spending, income and savings for the month, an AI insight about dining, and account balances (demo data)',
  '/screenshots/whereditgo/transactions.webp': 'whereditgo transactions list with categories and a quick edit panel (demo data)',
  '/screenshots/whereditgo/subscriptions.webp': 'whereditgo subscriptions found automatically, with upcoming charges and monthly cost by category (demo data)',
  '/screenshots/focusforce/status.webp': 'FocusForce running in a terminal: daily budgets and a 9-to-5 schedule for reddit and youtube',
  '/screenshots/mechmyday/app-3up.webp': 'MechMyDay on a phone: talk about the problem, get a fix-it-yourself recommendation with prices, and see your three options',
  '/screenshots/mechmyday/app-2up.webp': 'MechMyDay home screen and an example recommendation: fix it yourself for $55–200 instead of $160–380 at a mechanic',
  '/screenshots/hunter/plan.webp': 'Hunter day plan: a timeline of the day with finished tasks ticked off',
  '/screenshots/hunter/2-levelup.webp': 'Hunter level-up moment after finishing a quest',
  '/screenshots/hunter/3-hero-desktop.webp': 'Hunter hero page with rank art and four stats',
  '/screenshots/hunter/rank-s.webp': 'Hunter S-rank character art',
  '/screenshots/panda/panda.webp': 'Panda’s pixel-art faces',
};

export function altFor(src: string, fallback: string): string {
  return IMAGE_ALTS[src] ?? fallback;
}
