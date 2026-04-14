import { splitCategoriesByParity } from './splitCategoriesByParity';

describe('splitCategoriesByParity', () => {
  it('splits by index parity and preserves order', () => {
    const input = ['a', 'b', 'c', 'd', 'e'];

    const { topRow, bottomRow } = splitCategoriesByParity(input);

    expect(topRow).toEqual(['a', 'c', 'e']);
    expect(bottomRow).toEqual(['b', 'd']);
  });

  it('returns empty rows for empty input', () => {
    const { topRow, bottomRow } = splitCategoriesByParity<string>([]);

    expect(topRow).toEqual([]);
    expect(bottomRow).toEqual([]);
  });
});
