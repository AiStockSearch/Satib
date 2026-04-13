import { shouldMergePaymoBeforePinToggle } from './favoritePinPolicy';

describe('favoritePinPolicy', () => {
  it.each([
    [false, true],
    [true, false],
  ])('shouldMergePaymoBeforePinToggle(%p) === %p', (isPinned, expected) => {
    expect(shouldMergePaymoBeforePinToggle(isPinned)).toBe(expected);
  });
});
