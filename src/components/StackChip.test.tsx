import { render, screen } from '@testing-library/react';
import { StackChip } from './StackChip';

test('renders a known tech as an icon labeled with its name', () => {
  render(<StackChip name="Python" />);
  expect(screen.getByRole('img', { name: 'Python' })).toBeInTheDocument();
});

test('includes the tech name for a hover tooltip', () => {
  render(<StackChip name="React" />);
  expect(screen.getByText('React')).toBeInTheDocument();
});

test('falls back to a bracketed text chip when no icon exists', () => {
  render(<StackChip name="CUDA" />);
  expect(screen.queryByRole('img')).not.toBeInTheDocument();
  expect(screen.getByText('[CUDA]')).toBeInTheDocument();
});
