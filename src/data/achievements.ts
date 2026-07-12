export interface Achievement {
  slug: string;
  title: string;
  event: string;
  date: string;
  description: string;
  tags: string[];
  images: string[];
}

export const achievements: Achievement[] = [
  {
    slug: 'kinetic-vision',
    title: '1st Place — Kinetic Vision Challenge',
    event: 'Revolution UC',
    date: 'Apr 2026',
    description:
      'Awarded 1st place among 50+ teams and 230+ participants. Engineered a Python/Blender pipeline to generate synthetic 3D training data for computer vision, achieving all stretch goals within 24 hours.',
    tags: ['Python', 'Blender', 'Computer Vision'],
    images: [],
  },
];
