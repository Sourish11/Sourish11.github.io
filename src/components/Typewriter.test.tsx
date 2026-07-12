import { render, screen } from '@testing-library/react';
import { Typewriter } from './Typewriter';

// setup.ts mocks matchMedia to matches:false for all queries; override to reduced here.
import { vi } from 'vitest';
beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: true,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
});

test('renders full text immediately under reduced motion', () => {
  render(<Typewriter text="HELLO" />);
  expect(screen.getByText('HELLO')).toBeInTheDocument();
});
