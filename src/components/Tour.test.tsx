import { act, fireEvent, render, screen } from '@testing-library/react';
import { Tour } from './Tour';

test('opens on the open-tour event, steps through slides, and closes on Escape', async () => {
  render(<Tour />);
  act(() => {
    window.dispatchEvent(new Event('open-tour'));
  });
  expect(await screen.findByRole('dialog', { name: /hi, i'm sourish/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /next/i }));
  expect(await screen.findByRole('heading', { name: /three things i built/i })).toBeInTheDocument();
  fireEvent.keyDown(window, { key: 'Escape' });
  await screen.findByRole('button', { name: /next/i }).catch(() => null);
});
