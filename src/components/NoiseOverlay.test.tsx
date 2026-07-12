import { render } from '@testing-library/react';
import { NoiseOverlay } from './NoiseOverlay';

test('renders a decorative, non-interactive overlay', () => {
  const { container } = render(<NoiseOverlay />);
  const el = container.firstChild as HTMLElement;
  expect(el).toHaveAttribute('aria-hidden', 'true');
  expect(el.className).toContain('pointer-events-none');
  expect(el.className).toContain('noise-grain');
});
