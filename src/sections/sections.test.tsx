import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Projects } from './Projects';
import { Skills } from './Skills';
import { Contact } from './Contact';
import { projects } from '../data/projects';
import { skillGroups } from '../data/skills';

test('Projects renders a card for every project that opens its case file', () => {
  render(<Projects />);
  fireEvent.click(screen.getByRole('button', { name: /show \d+ more projects/i }));
  for (const p of projects) {
    expect(screen.getByRole('button', { name: `Open case file: ${p.name}` })).toBeInTheDocument();
  }
  fireEvent.click(screen.getByRole('button', { name: 'Open case file: Hunter System' }));
  expect(window.location.hash).toBe('#case/hunter');
});

test('Projects filters by category', async () => {
  render(<Projects />);
  fireEvent.click(screen.getByRole('button', { name: /^phone apps/i }));
  expect(screen.getByRole('button', { name: /^phone apps/i })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: 'Open case file: blockinator' })).toBeInTheDocument();
  await waitFor(() =>
    expect(screen.queryByRole('button', { name: 'Open case file: bindery' })).not.toBeInTheDocument(),
  );
});

test('Skills renders every group label', () => {
  render(<Skills />);
  for (const g of skillGroups) {
    expect(screen.getByText(g.label)).toBeInTheDocument();
  }
});

test('Contact links out to github and linkedin, and offers an email copy button', () => {
  render(<Contact />);
  expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/Sourish11');
  expect(screen.getByRole('button', { name: /email/i })).toBeInTheDocument();
});

