import { buildMyAdsQueryKey } from '../myAdsPaginationReducer';

describe('buildMyAdsQueryKey', () => {
  const base = {
    search: '',
    statusId: 'all' as const,
    sortId: 'default' as const,
    withPhotoFilterEnabled: false,
  };

  it('returns deterministic string for same parts', () => {
    expect(buildMyAdsQueryKey(base)).toBe(buildMyAdsQueryKey({ ...base }));
  });

  it('normalizes search with trim and lower case', () => {
    const a = { ...base, search: '  Foo ' };
    const b = { ...base, search: 'foo' };
    expect(buildMyAdsQueryKey(a)).toBe(buildMyAdsQueryKey(b));
  });

  it('encodes search for stable cache segments', () => {
    const key = buildMyAdsQueryKey({ ...base, search: 'a|b=c' });
    expect(key).toContain('s=');
    expect(key).toMatch(/^s=/);
  });

  it('changes when status, sort, or photo filter change', () => {
    const k0 = buildMyAdsQueryKey(base);
    expect(buildMyAdsQueryKey({ ...base, statusId: 'active' })).not.toBe(k0);
    expect(buildMyAdsQueryKey({ ...base, sortId: 'new' })).not.toBe(k0);
    expect(buildMyAdsQueryKey({ ...base, withPhotoFilterEnabled: true })).not.toBe(k0);
  });

  it('includes expected segments', () => {
    const key = buildMyAdsQueryKey({
      ...base,
      search: 'x',
      statusId: 'moderation',
      sortId: 'with-photo',
      withPhotoFilterEnabled: true,
    });
    expect(key).toContain('st=moderation');
    expect(key).toContain('so=with-photo');
    expect(key).toContain('p=1');
  });
});
