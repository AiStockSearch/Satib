import type { MessageDto } from '@/api/chats';

import { filterMessagesByLocalSearch } from '../chatDialogMessageSearch';

function msg(id: string, content: string): MessageDto {
  return {
    id,
    chatId: 'c1',
    senderId: 'u1',
    content,
    createdAt: '2026-01-01T12:00:00.000Z',
    attachmentUrl: null,
  } as MessageDto;
}

describe('filterMessagesByLocalSearch', () => {
  const list = [msg('a', 'Здравствуйте'), msg('b', 'HELLO world'), msg('c', '  ')];

  it('returns empty for empty or whitespace query', () => {
    expect(filterMessagesByLocalSearch(list, '')).toEqual([]);
    expect(filterMessagesByLocalSearch(list, '   ')).toEqual([]);
  });

  it('matches case-insensitively', () => {
    expect(filterMessagesByLocalSearch(list, 'hello')).toEqual([list[1]]);
    expect(filterMessagesByLocalSearch(list, 'здрав')).toEqual([list[0]]);
  });

  it('trims query', () => {
    expect(filterMessagesByLocalSearch(list, '  hello  ')).toEqual([list[1]]);
  });

  it('preserves ascending merge order of input array', () => {
    const ordered = [msg('a', 'ab'), msg('b', 'bc'), msg('c', 'zz')];
    expect(filterMessagesByLocalSearch(ordered, 'b')).toEqual([ordered[0], ordered[1]]);
  });

  it('does not match empty message body', () => {
    const empty = [msg('x', ''), msg('y', '   ')];
    expect(filterMessagesByLocalSearch(empty, 'a')).toEqual([]);
  });
});
