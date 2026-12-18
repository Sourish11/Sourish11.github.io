import { fireEvent, render, screen } from '@testing-library/react';
import { Shell } from './Shell';

function type(cmd: string) {
  const input = screen.getByLabelText('Shell command');
  fireEvent.change(input, { target: { value: cmd } });
  fireEvent.keyDown(input, { key: 'Enter' });
}

test('opens with the button, runs commands, and tab-completes', async () => {
  render(<Shell />);
  fireEvent.click(screen.getByRole('button', { name: /open shell/i }));
  expect(await screen.findByRole('dialog', { name: /interactive shell/i })).toBeInTheDocument();
  type('help');
  expect(screen.getByText('list projects')).toBeInTheDocument();
  type('nope');
  expect(screen.getByText(/command not found: nope/)).toBeInTheDocument();
  const input = screen.getByLabelText('Shell command') as HTMLInputElement;
  fireEvent.change(input, { target: { value: 'open hun' } });
  fireEvent.keyDown(input, { key: 'Tab' });
  expect(input.value).toBe('open hunter');
});

test('toggles with ctrl+k', async () => {
  render(<Shell />);
  fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
  expect(await screen.findByRole('dialog', { name: /interactive shell/i })).toBeInTheDocument();
});
