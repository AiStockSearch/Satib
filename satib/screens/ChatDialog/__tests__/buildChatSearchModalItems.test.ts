import { buildChatSearchModalItems } from '../domain/buildChatSearchModalItems';

describe('buildChatSearchModalItems', () => {
  const baseInput = {
    clearRowId: '__clear__',
    noMatchRowId: '__nomatch__',
    clearLabel: 'Очистить поиск',
    noMatchesLabel: 'Нет совпадений',
    maxPreviewLen: 10,
  };

  it('returns empty list for blank query', () => {
    const result = buildChatSearchModalItems({
      ...baseInput,
      query: '   ',
      matches: [{ id: 'm1', text: 'Привет', timeText: '10:00' }],
    });
    expect(result).toEqual([]);
  });

  it('returns no-match row and clear row when no matches', () => {
    const result = buildChatSearchModalItems({
      ...baseInput,
      query: 'abc',
      matches: [],
    });
    expect(result).toEqual([
      { id: '__nomatch__', label: 'Нет совпадений', disabled: true },
      { id: '__clear__', label: 'Очистить поиск' },
    ]);
  });

  it('truncates long labels and appends clear row at end', () => {
    const result = buildChatSearchModalItems({
      ...baseInput,
      query: 'abc',
      matches: [{ id: 'm1', text: '1234567890xxx', timeText: '10:00' }],
    });
    expect(result).toEqual([
      { id: 'm1', label: '123456789…', subtitle: '10:00' },
      { id: '__clear__', label: 'Очистить поиск' },
    ]);
  });
});

