import { render, screen } from '@testing-library/react';
import { About } from './About';

test('renders the about terminal window', () => {
  render(<About />);
  expect(screen.getByText(/about --verbose/i)).toBeInTheDocument();
});
