export interface Snapshot {
  src: string;
  caption: string;
  /** Section or case file it links to, if any. */
  href?: string;
}

/** Real pictures from the work: events, teams, and the things I built. */
export const snapshots: Snapshot[] = [
  { src: '/snapshots/kv-1.webp', caption: 'Revolution UC 2026, the weekend we took 1st', href: '#achievements' },
  { src: '/snapshots/kv-3.webp', caption: 'the synthetic training data our pipeline generated', href: '#achievements' },
  { src: '/photos/learn21-team.webp', caption: 'the Learn21 team, end of my co-op', href: '#experience' },
  { src: '/screenshots/mechmyday/3d-exploded.webp', caption: 'MechMyDay’s 3D repair guide (2nd, UC Startup Weekend)', href: '#case/mechmyday' },
  { src: '/snapshots/kv-5.webp', caption: 'hackathon crew, Revolution UC 2026', href: '#achievements' },
  { src: '/screenshots/hunter/rank-s.webp', caption: 'S-rank art from Hunter, my real-life RPG', href: '#case/hunter' },
  { src: '/snapshots/kv-6.webp', caption: 'meeting people at Revolution UC', href: '#achievements' },
  { src: '/screenshots/hunter/2-levelup.webp', caption: 'Hunter’s level-up screen', href: '#case/hunter' },
  { src: '/snapshots/kv-7.webp', caption: 'hackathon fuel', href: '#achievements' },
  { src: '/screenshots/panda/panda.png', caption: 'Panda, my voice assistant, in pixels', href: '#case/panda' },
];
