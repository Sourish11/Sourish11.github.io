import { render, screen } from '@testing-library/react';
import { Achievements } from './Achievements';
import { achievements } from '../data/achievements';

test('renders each achievement with its title, event and date', () => {
  render(<Achievements />);
  for (const a of achievements) {
    expect(screen.getByText(a.title)).toBeInTheDocument();
    expect(screen.getByText(a.event)).toBeInTheDocument();
    expect(screen.getByText(a.date)).toBeInTheDocument();
  }
  expect(screen.getByText(/\[Blender\]/)).toBeInTheDocument();
});
