import { resolveChatListRowTitle, isLikelyUuid, truncateCompanionIdForDisplay } from './chatListTitleResolve';

const labels = { fallbackUser: 'Пользователь', fallbackChat: 'Чат' };

describe('chatListTitleResolve', () => {
  it('isLikelyUuid accepts standard uuid', () => {
    expect(isLikelyUuid('aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee')).toBe(true);
    expect(isLikelyUuid('Alex')).toBe(false);
  });

  it('truncateCompanionIdForDisplay shortens long ids', () => {
    expect(truncateCompanionIdForDisplay('aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee')).toBe('aaaaaaaa…');
    expect(truncateCompanionIdForDisplay('short')).toBe('short');
  });

  it('resolveChatListRowTitle uses profile display name when data present', () => {
    const title = resolveChatListRowTitle(
      'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      {
        data: {
          id: 'x',
          phone: '+1',
          role: 'u',
          lang: 'ru',
          name: 'Иван',
          surname: 'Петров',
        },
        isError: false,
      },
      labels
    );
    expect(title).toBe('Иван Петров');
  });

  it('resolveChatListRowTitle uses truncated uuid while pending', () => {
    const title = resolveChatListRowTitle(
      'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      { data: undefined, isError: false },
      labels
    );
    expect(title).toBe('aaaaaaaa…');
  });

  it('resolveChatListRowTitle uses fallbackUser on error for uuid', () => {
    const title = resolveChatListRowTitle(
      'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      { data: undefined, isError: true },
      labels
    );
    expect(title).toBe('Пользователь');
  });

  it('resolveChatListRowTitle empty companion uses fallbackChat', () => {
    expect(resolveChatListRowTitle('   ', { data: undefined, isError: false }, labels)).toBe(
      'Чат'
    );
  });
});
