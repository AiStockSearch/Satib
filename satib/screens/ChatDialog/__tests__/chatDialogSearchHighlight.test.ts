import { normalizeQuery, splitByQuery } from '../chatDialogSearchHighlight';

describe('chatDialogSearchHighlight', () => {
  it('normalizeQuery trims and lowercases', () => {
    expect(normalizeQuery('  Hello ')).toBe('hello');
  });

  it('splitByQuery returns single segment when query empty', () => {
    expect(splitByQuery('abc', '')).toEqual([{ text: 'abc', highlight: false }]);
    expect(splitByQuery('abc', '   ')).toEqual([{ text: 'abc', highlight: false }]);
  });

  it('splitByQuery highlights case-insensitive matches', () => {
    expect(splitByQuery('Hello world', 'ell')).toEqual([
      { text: 'H', highlight: false },
      { text: 'ell', highlight: true },
      { text: 'o world', highlight: false },
    ]);
  });
});

