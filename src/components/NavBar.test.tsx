import { render, screen } from '@testing-library/react';
import { NavBar, SECTIONS } from './NavBar';

test('renders the prompt and one link per section', () => {
  render(<NavBar />);
  expect(screen.getByText('~/Sourish11$')).toBeInTheDocument();
  for (const s of SECTIONS) {
    expect(screen.getByRole('link', { name: new RegExp(s.label, 'i') })).toBeInTheDocument();
  }
});
