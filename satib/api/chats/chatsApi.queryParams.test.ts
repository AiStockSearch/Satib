import { buildChatsListQueryParams, buildChatsMessagesQueryParams } from './chatsApi';

describe('buildChatsListQueryParams', () => {
  it('drops empty search so axios does not send search=', () => {
    expect(buildChatsListQueryParams({ filter: 'all', search: '' })).toEqual({ filter: 'all' });
    expect(buildChatsListQueryParams({ filter: 'all', search: '   ' })).toEqual({ filter: 'all' });
  });

  it('includes trimmed search when non-empty', () => {
    expect(buildChatsListQueryParams({ filter: 'all', search: '  phone  ' })).toEqual({
      filter: 'all',
      search: 'phone',
    });
  });

  it('returns undefined when no params to send', () => {
    expect(buildChatsListQueryParams({})).toBeUndefined();
  });
});

describe('buildChatsMessagesQueryParams', () => {
  it('omits empty cursor and search', () => {
    expect(
      buildChatsMessagesQueryParams({
        order: 'desc',
        limit: 50,
        cursor: '',
        search: '',
      })
    ).toEqual({ order: 'desc', limit: 50 });
  });
});
