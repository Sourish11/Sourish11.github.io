import { render, screen } from '@testing-library/react';
import { ProgressBar } from './ProgressBar';

test('renders hash/dot segments proportional to value', () => {
  render(<ProgressBar value={60} segments={10} label="React" />);
  expect(screen.getByText('[######....]')).toBeInTheDocument();
});

test('shows percent when requested', () => {
  render(<ProgressBar value={80} segments={10} showPercent label="React" />);
  expect(screen.getByText(/80%/)).toBeInTheDocument();
});

test('exposes an accessible meter with the value', () => {
  render(<ProgressBar value={60} segments={10} label="React" />);
  const meter = screen.getByRole('meter', { name: 'React' });
  expect(meter).toHaveAttribute('aria-valuenow', '60');
});

test('clamps out-of-range values', () => {
  render(<ProgressBar value={999} segments={10} />);
  expect(screen.getByText('[##########]')).toBeInTheDocument();
});
