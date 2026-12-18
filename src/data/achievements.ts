export interface Achievement {
  slug: string;
  title: string;
  event: string;
  date: string;
  description: string;
  tags: string[];
  images: string[];
  /** Optional project case file this win belongs to. */
  caseSlug?: string;
}

export const achievements: Achievement[] = [
  {
    slug: 'startup-weekend',
    title: '2nd Place — UC Startup Weekend',
    event: 'Startup Weekend, University of Cincinnati',
    date: 'Nov 2026',
    description:
      'Our team pitched MechMyDay: describe a car problem in plain words and get a clear report, a do-it-yourself 3D repair guide, or fair quotes from nearby mechanics. I built the working app over the weekend so the pitch came with a real, working product, and we took 2nd place.',
    tags: ['Startup', 'Next.js', 'AI', '3D'],
    images: [
      '/screenshots/mechmyday/3d-exploded.webp',
      '/screenshots/mechmyday/parts.webp',
      '/screenshots/mechmyday/3d-coil.webp',
    ],
    caseSlug: 'mechmyday',
  },
  {
    slug: 'kinetic-vision',
    title: '1st Place — Kinetic Vision Challenge',
    event: 'Revolution UC',
    date: 'Apr 2026',
    description:
      'Awarded 1st place among 50+ teams and 230+ participants. Engineered a Python/Blender pipeline to generate synthetic 3D training data for computer vision, achieving all stretch goals within 24 hours.',
    tags: ['Python', 'Blender', 'Computer Vision'],
    images: [
      '/achievements/kinetic-vision/P1.jpeg',
      '/achievements/kinetic-vision/P2.jpeg',
      '/achievements/kinetic-vision/P3.jpeg',
      '/achievements/kinetic-vision/P4.jpeg',
      '/achievements/kinetic-vision/P5.jpeg',
      '/achievements/kinetic-vision/P6.jpeg',
      '/achievements/kinetic-vision/P7.jpeg',
    ],
  },
];
