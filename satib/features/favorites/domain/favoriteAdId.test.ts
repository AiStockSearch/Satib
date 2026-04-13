import { isValidFavoriteAdId, normalizeFavoriteAdId } from './favoriteAdId';

describe('favoriteAdId', () => {
  describe('normalizeFavoriteAdId', () => {
    it.each([
      ['  abc  ', 'abc'],
      ['x', 'x'],
      ['', ''],
      ['\t\n', ''],
    ])('normalizes %p → %p', (raw, expected) => {
      expect(normalizeFavoriteAdId(raw)).toBe(expected);
    });
  });

  describe('isValidFavoriteAdId', () => {
    it.each([
      ['abc', true],
      ['0', true],
      ['', false],
    ])('isValidFavoriteAdId(%p) === %p', (id, expected) => {
      expect(isValidFavoriteAdId(id)).toBe(expected);
    });
  });
});
