export const profile = {
  name: 'SOURISH KUMAR',
  handle: 'Sourish11',
  taglines: ['full-stack engineer', 'applied ai / computer vision', 'cs @ university of cincinnati'],
  /** One sentence anyone understands, shown above everything technical. */
  intro: 'I build software people actually use: tools for hospitals, schools, small businesses and my own everyday life.',
  bio: `I'm a computer science student at the University of Cincinnati who has already worked on real products: apps for doctors and researchers at Cincinnati Children's, a data platform used by K-12 schools, and a computer vision system for a university biology research lab. Outside of work I build the tools I wish existed, and then I use them every day.`,
  facts: [
    { label: 'studying', value: 'B.S. Computer Science, University of Cincinnati (co-op track)' },
    { label: 'worked with', value: "Cincinnati Children's, Learn21, two UC research labs" },
    { label: 'favorite kind of work', value: 'taking an idea from a sketch to something people rely on' },
    { label: 'off the clock', value: 'I speak Tamil, English, French and some Japanese, and once placed 6th in India in a national French exam' },
  ],
  awards: [
    { label: '1st of 50+ teams · Revolution UC' },
    { label: '2nd · UC Startup Weekend' },
  ],
  role: 'full-stack engineer · applied AI · CS @ University of Cincinnati',
  now: 'building Panda, a voice assistant that starts software tasks for me and asks before anything risky',
  stats: [
    { value: 61, suffix: '', label: 'code changes shipped to a school data platform in one 15-week term' },
    { value: 1200, suffix: '+', label: 'automatic checks keeping my biggest side project reliable' },
    { value: 4, suffix: '', label: 'roles in industry and university research' },
    { value: 13, suffix: '', label: 'projects on this page, from weekend hacks to tools I use daily' },
  ],
  links: {
    github: 'https://github.com/Sourish11',
    linkedin: 'https://www.linkedin.com/in/sourishkumar001',
    email: 'sourishkumar.dev@gmail.com',
  },
} as const;
