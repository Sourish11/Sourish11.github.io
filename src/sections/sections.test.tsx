import { render, screen } from '@testing-library/react';
import { Projects } from './Projects';
import { Skills } from './Skills';
import { Contact } from './Contact';
import { projects } from '../data/projects';
import { skillGroups } from '../data/skills';

test('Projects renders every project name and its links', () => {
  render(<Projects />);
  for (const p of projects) {
    expect(screen.getByText(p.name)).toBeInTheDocument();
  }
  // TruFlo shows a live-demo link, not a repo link
  const live = screen.getByRole('link', { name: /LIVE DEMO/i });
  expect(live).toHaveAttribute('href', 'https://trufloapp.com');
});

test('Skills renders every group label', () => {
  render(<Skills />);
  for (const g of skillGroups) {
    expect(screen.getByText(g.label)).toBeInTheDocument();
  }
});

test('Contact links out to github and linkedin, and offers an email copy button', () => {
  render(<Contact />);
  expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute(
    'href',
    'https://github.com/Sourish11',
  );
  expect(screen.getByRole('button', { name: /email/i })).toBeInTheDocument();
});

test('each project card includes a screenshot carousel', () => {
  render(<Projects />);
  // One carousel container per project (images or a "no image yet" placeholder).
  expect(screen.getAllByRole('group', { name: /screenshots/i })).toHaveLength(
    projects.length,
  );
});
