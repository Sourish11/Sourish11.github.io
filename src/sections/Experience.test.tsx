import { render, screen } from '@testing-library/react';
import { Experience } from './Experience';
import { experience } from '../data/experience';

test('renders every experience entry with a timeline node marker', () => {
  render(<Experience />);
  for (const e of experience) {
    expect(screen.getByText(e.role)).toBeInTheDocument();
  }
  // one diamond node per entry, sitting on the shared spine
  expect(screen.getAllByText('◆')).toHaveLength(experience.length);
});
