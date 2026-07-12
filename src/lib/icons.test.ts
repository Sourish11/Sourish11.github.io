import { resolveIcon } from './icons';

test('resolves a known icon basename to a url', () => {
  expect(typeof resolveIcon('React')).toBe('string');
});

test('returns undefined for an unknown icon', () => {
  expect(resolveIcon('DefinitelyNotAnIcon')).toBeUndefined();
});
