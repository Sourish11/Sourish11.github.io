import { renderHook } from '@testing-library/react';
import { useInViewOnce } from './useInViewOnce';

test('returns a ref and starts not-in-view (motion enabled)', () => {
  const { result } = renderHook(() => useInViewOnce());
  expect(typeof result.current.ref).toBe('function');
  expect(result.current.inView).toBe(false);
});
