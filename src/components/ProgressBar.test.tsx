import { render, screen } from '@testing-library/react';
import { ProgressBar } from './ProgressBar';

test('renders filled/empty segments proportional to value', () => {
  render(<ProgressBar value={60} segments={10} label="React" />);
  expect(screen.getByText('[||||||....]')).toBeInTheDocument();
});

test('exposes an accessible meter with the value', () => {
  render(<ProgressBar value={60} segments={10} label="React" />);
  const meter = screen.getByRole('meter', { name: 'React' });
  expect(meter).toHaveAttribute('aria-valuenow', '60');
});

test('clamps out-of-range values', () => {
  render(<ProgressBar value={999} segments={10} />);
  expect(screen.getByText('[||||||||||]')).toBeInTheDocument();
});
