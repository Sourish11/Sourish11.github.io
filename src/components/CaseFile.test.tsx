import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { CaseFile } from './CaseFile';
import { findProject, projects } from '../data/projects';

test('renders the case file sections and closes on Escape', () => {
  const onClose = vi.fn();
  const onNavigate = vi.fn();
  render(<CaseFile project={findProject('hunter')} onClose={onClose} onNavigate={onNavigate} />);
  const dialog = screen.getByRole('dialog');
  expect(dialog).toHaveAttribute('aria-modal', 'true');
  expect(screen.getByRole('heading', { level: 2, name: 'Hunter System' })).toBeInTheDocument();
  for (const h of [/the problem/i, /what i built/i, /how it flows/i, /outcome/i]) {
    expect(screen.getByRole('heading', { name: h })).toBeInTheDocument();
  }
  fireEvent.keyDown(window, { key: 'ArrowRight' });
  const i = projects.findIndex((p) => p.slug === 'hunter');
  expect(onNavigate).toHaveBeenCalledWith(projects[(i + 1) % projects.length].slug);
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(onClose).toHaveBeenCalled();
});

test('renders nothing without a project', () => {
  render(<CaseFile project={undefined} onClose={() => {}} onNavigate={() => {}} />);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
