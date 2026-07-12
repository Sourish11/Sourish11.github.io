import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { BracketButton } from './BracketButton';

test('wraps children in brackets', () => {
  render(<BracketButton>GITHUB</BracketButton>);
  expect(screen.getByText(/\[\s*GITHUB\s*\]/)).toBeInTheDocument();
});

test('renders an external anchor with safe rel', () => {
  render(<BracketButton href="https://example.com" external>GO</BracketButton>);
  const link = screen.getByRole('link');
  expect(link).toHaveAttribute('href', 'https://example.com');
  expect(link).toHaveAttribute('target', '_blank');
  expect(link.getAttribute('rel')).toContain('noopener');
});

test('fires onClick when rendered as a link', () => {
  const onClick = vi.fn();
  render(<BracketButton href="https://example.com" onClick={onClick}>GO</BracketButton>);
  fireEvent.click(screen.getByRole('link'));
  expect(onClick).toHaveBeenCalledTimes(1);
});
