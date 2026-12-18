import { fireEvent, render, screen } from '@testing-library/react';
import { Experience } from './Experience';
import { experience } from '../data/experience';

test('renders every experience entry with a timeline node marker', () => {
  render(<Experience />);
  for (const e of experience) {
    expect(screen.getByText(e.org)).toBeInTheDocument();
  }
  // one diamond node per entry, sitting on the shared spine
  expect(screen.getAllByText('◆')).toHaveLength(experience.length);
});

test('an entry with a story expands to show it', () => {
  render(<Experience />);
  const toggle = screen.getByRole('button', { name: /learning to ask first/i });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(toggle);
  expect(screen.getByRole('button', { name: /hide story/i })).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText(/review comments per UI merge request/i)).toBeInTheDocument();
});
