import { render, screen, fireEvent, act } from '@testing-library/react';
import { ImageCarousel } from './ImageCarousel';

const imgs = ['/a/01.png', '/a/02.png', '/a/03.png'];

test('shows a placeholder when there are no images', () => {
  render(<ImageCarousel images={[]} label="demo" />);
  expect(screen.getByText(/no image yet/i)).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /next image/i })).not.toBeInTheDocument();
});

test('a single image renders with no navigation controls', () => {
  render(<ImageCarousel images={['/a/01.png']} label="demo" />);
  expect(screen.getByRole('img')).toHaveAttribute('src', '/a/01.png');
  expect(screen.queryByRole('button', { name: /next image/i })).not.toBeInTheDocument();
  expect(screen.queryByText('01/01')).not.toBeInTheDocument();
});

test('next/previous buttons cycle with wraparound', () => {
  render(<ImageCarousel images={imgs} label="demo" />);
  expect(screen.getByText('01/03')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /next image/i }));
  expect(screen.getByText('02/03')).toBeInTheDocument();
  expect(screen.getByAltText('demo screenshot 2')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /previous image/i }));
  expect(screen.getByText('01/03')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /previous image/i }));
  expect(screen.getByText('03/03')).toBeInTheDocument();
});

test('arrow keys navigate when the carousel region is focused', () => {
  render(<ImageCarousel images={imgs} label="demo" />);
  const region = screen.getByRole('group', { name: /demo screenshots/i });
  fireEvent.keyDown(region, { key: 'ArrowRight' });
  expect(screen.getByText('02/03')).toBeInTheDocument();
  fireEvent.keyDown(region, { key: 'ArrowLeft' });
  expect(screen.getByText('01/03')).toBeInTheDocument();
});

test('dot buttons jump to a specific slide', () => {
  render(<ImageCarousel images={imgs} label="demo" />);
  fireEvent.click(screen.getByRole('button', { name: /go to image 3/i }));
  expect(screen.getByText('03/03')).toBeInTheDocument();
});

test('autoplay advances after the interval and pauses on hover', () => {
  vi.useFakeTimers();
  try {
    render(<ImageCarousel images={imgs} label="demo" intervalMs={4000} />);
    expect(screen.getByText('01/03')).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(4000); });
    expect(screen.getByText('02/03')).toBeInTheDocument();
    const region = screen.getByRole('group', { name: /demo screenshots/i });
    fireEvent.mouseEnter(region);
    act(() => { vi.advanceTimersByTime(8000); });
    expect(screen.getByText('02/03')).toBeInTheDocument();
    fireEvent.mouseLeave(region);
    act(() => { vi.advanceTimersByTime(4000); });
    expect(screen.getByText('03/03')).toBeInTheDocument();
  } finally {
    vi.useRealTimers();
  }
});

test('falls back to the placeholder when an image fails to load', () => {
  render(<ImageCarousel images={imgs} label="demo" />);
  fireEvent.error(screen.getByAltText('demo screenshot 1'));
  expect(screen.getByText(/no image yet/i)).toBeInTheDocument();
});
