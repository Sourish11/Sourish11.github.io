import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { Contact } from './Contact';
import { profile } from '../data/profile';

test('copies email to clipboard and shows a toast', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.assign(navigator, { clipboard: { writeText } });

  render(<Contact />);
  fireEvent.click(screen.getByRole('button', { name: /email/i }));

  await waitFor(() => expect(writeText).toHaveBeenCalledWith(profile.links.email));
  expect(await screen.findByText(/email copied/i)).toBeInTheDocument();
});
