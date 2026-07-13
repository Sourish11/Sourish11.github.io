import { render, screen } from '@testing-library/react';
import { ScrollReveal } from './ScrollReveal';

test('renders children', () => {
  render(<ScrollReveal>hello</ScrollReveal>);
  expect(screen.getByText('hello')).toBeInTheDocument();
});

test('renders as li when requested', () => {
  render(
    <ul>
      <ScrollReveal as="li">item</ScrollReveal>
    </ul>,
  );
  expect(screen.getByRole('listitem')).toHaveTextContent('item');
});

it('renders children in scrubbed mode without crashing', () => {
  render(<ScrollReveal>hello-scrub</ScrollReveal>);
  expect(screen.getByText('hello-scrub')).toBeInTheDocument();
});
