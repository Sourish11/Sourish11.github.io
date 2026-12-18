export interface Snapshot {
  src: string;
  caption: string;
  /** Section or case file it links to, if any. */
  href?: string;
}

/** Real-life photos only: people, teams and events. Project pictures live in the cards and case files. */
export const snapshots: Snapshot[] = [
  { src: '/snapshots/kv-1.webp', caption: 'Revolution UC 2026, the weekend we took 1st', href: '#achievements' },
  { src: '/photos/learn21-team.webp', caption: 'The Learn21 team, end of my co-op', href: '#experience' },
  { src: '/snapshots/kv-4.webp', caption: 'Group photo at Revolution UC 2026', href: '#achievements' },
  { src: '/snapshots/kv-2.webp', caption: 'Celebrating at Revolution UC 2026', href: '#achievements' },
  { src: '/snapshots/kv-5.webp', caption: 'With a fellow hacker at Revolution UC 2026', href: '#achievements' },
];
