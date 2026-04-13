import { parseFavoriteAdIdsFromPayload } from '../parseFavoriteAdIdsFromPayload';

describe('parseFavoriteAdIdsFromPayload', () => {
  it('reads adId string', () => {
    expect(parseFavoriteAdIdsFromPayload({ adId: ' x ' })).toEqual(['x']);
  });

  it('reads adIds array', () => {
    expect(parseFavoriteAdIdsFromPayload({ adIds: ['a', '', ' b '] })).toEqual(['a', 'b']);
  });

  it('returns undefined when empty', () => {
    expect(parseFavoriteAdIdsFromPayload(undefined)).toBeUndefined();
    expect(parseFavoriteAdIdsFromPayload({})).toBeUndefined();
  });
});
