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
      'Our team pitched MechMyDay with a real, working app I built over the weekend, and took 2nd place.',
    tags: [],
    images: [],
    caseSlug: 'mechmyday',
  },
  {
    slug: 'kinetic-vision',
    title: '1st Place — Kinetic Vision Challenge',
    event: 'Revolution UC',
    date: 'Apr 2026',
    description:
      'We taught a computer to recognize products using practice pictures a program made for us, and took 1st place out of 50+ teams and 230+ people. Under the hood: a Python + Blender pipeline that generates labelled 3D training images, with every stretch goal done in 24 hours.',
    tags: ['Python', 'Blender', 'Computer Vision'],
    images: [
      '/achievements/kinetic-vision/P1.webp',
      '/achievements/kinetic-vision/P2.webp',
      '/achievements/kinetic-vision/P3.webp',
      '/achievements/kinetic-vision/P4.webp',
      '/achievements/kinetic-vision/P5.webp',
      '/achievements/kinetic-vision/P6.webp',
      '/achievements/kinetic-vision/P7.webp',
    ],
  },
];
