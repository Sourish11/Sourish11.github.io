import { render, screen } from '@testing-library/react';
import { About } from './About';
import { profile } from '../data/profile';

test('about is a labelled section with the full bio and quick facts', () => {
  render(<About />);
  expect(screen.getByRole('region', { name: /about me/i })).toBeInTheDocument();
  expect(screen.getByText(profile.bio)).toBeInTheDocument();
  for (const f of profile.facts) expect(screen.getByText(f.value)).toBeInTheDocument();
});
