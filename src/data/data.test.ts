import { profile } from './profile';
import { experience } from './experience';
import { skillGroups } from './skills';
import { projects } from './projects';
import { achievements } from './achievements';

test('profile has required identity fields', () => {
  expect(profile.name).toMatch(/sourish/i);
  expect(profile.links.github).toBe('https://github.com/Sourish11');
  expect(profile.links.linkedin).toBe('https://www.linkedin.com/in/sourishkumar001');
  expect(profile.links.email).toBe('sourishkumar.dev@gmail.com');
  expect(profile.taglines.length).toBeGreaterThan(0);
});

test('experience entries are well-formed', () => {
  expect(experience.length).toBeGreaterThanOrEqual(3);
  for (const e of experience) {
    expect(e.org).toBeTruthy();
    expect(e.role).toBeTruthy();
    expect(e.bullets.length).toBeGreaterThan(0);
    expect(['OK', 'RUNNING']).toContain(e.status);
  }
});

test('skill levels are within 1..5', () => {
  const all = skillGroups.flatMap((g) => g.skills);
  expect(all.length).toBeGreaterThan(0);
  for (const s of all) {
    expect(s.level).toBeGreaterThanOrEqual(1);
    expect(s.level).toBeLessThanOrEqual(5);
  }
});

test('the original projects are still listed, each with an images array', () => {
  expect(projects.length).toBeGreaterThanOrEqual(4);
  const names = projects.map((p) => p.name);
  expect(names).toEqual(
    expect.arrayContaining(['coop-tracker', 'bindery', 'Travel_Planner', 'TruFlo']),
  );
  for (const p of projects) {
    expect(Array.isArray(p.images)).toBe(true);
  }
});

test('TruFlo links to the live demo only and leads with the team-lead role', () => {
  const truflo = projects.find((p) => p.name === 'TruFlo')!;
  expect(truflo.links).toHaveLength(1);
  expect(truflo.links[0].href).toBe('https://trufloapp.com');
  expect(truflo.links.some((l) => l.href.includes('github.com'))).toBe(false);
  expect(truflo.built.join(' ')).toMatch(/led a team of five/i);
  expect(truflo.stack).toEqual(expect.arrayContaining(['React', 'Firebase', 'Zustand', 'Vercel']));
});

test('achievements are well-formed', () => {
  expect(achievements.length).toBeGreaterThanOrEqual(1);
  for (const a of achievements) {
    expect(a.slug).toBeTruthy();
    expect(a.title).toBeTruthy();
    expect(a.event).toBeTruthy();
    expect(a.date).toBeTruthy();
    expect(a.description).toBeTruthy();
    expect(Array.isArray(a.tags)).toBe(true);
    expect(Array.isArray(a.images)).toBe(true);
  }
  const kv = achievements.find((a) => a.slug === 'kinetic-vision')!;
  expect(kv.title).toMatch(/kinetic vision/i);
});

test('every project has a unique slug and a complete case file', () => {
  const slugs = new Set(projects.map((p) => p.slug));
  expect(slugs.size).toBe(projects.length);
  for (const p of projects) {
    expect(p.tagline).toBeTruthy();
    expect(p.problem).toBeTruthy();
    expect(p.built.length).toBeGreaterThan(0);
    expect(p.pipeline.length).toBeGreaterThanOrEqual(3);
    expect(p.outcome.length).toBeGreaterThan(0);
  }
});
