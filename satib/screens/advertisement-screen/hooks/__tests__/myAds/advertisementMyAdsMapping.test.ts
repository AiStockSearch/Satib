import {
  MY_ADS_PAGE_SIZE,
  mapMyAdsStatusFilterToBackend,
  mapSortToBackend,
} from '../../myAds/advertisementMyAdsMapping';

describe('advertisementMyAdsMapping', () => {
  describe('MY_ADS_PAGE_SIZE', () => {
    it('matches pagination contract with adsApi.getMyAds', () => {
      expect(MY_ADS_PAGE_SIZE).toBe(10);
    });
  });

  describe('mapSortToBackend', () => {
    it.each<
      [Parameters<typeof mapSortToBackend>[0], ReturnType<typeof mapSortToBackend>]
    >([
      ['default', undefined],
      ['new', 'date_desc'],
      ['old', 'date_asc'],
      ['positive', 'RANK_DESC'],
      ['negative', 'RANK_ASC'],
      ['with-photo', 'date_desc'],
    ])('maps %s → %s', (key, expected) => {
      expect(mapSortToBackend(key)).toBe(expected);
    });
  });

  describe('mapMyAdsStatusFilterToBackend', () => {
    it.each<
      [Parameters<typeof mapMyAdsStatusFilterToBackend>[0], ReturnType<typeof mapMyAdsStatusFilterToBackend>]
    >([
      ['all', undefined],
      ['unpublished', undefined],
      ['active', 'ACTIVE'],
      ['moderation', 'PENDING_MODERATION'],
      ['archive', 'ARCHIVED'],
    ])('maps status filter %s → %s', (id, expected) => {
      expect(mapMyAdsStatusFilterToBackend(id)).toBe(expected);
    });
  });
});
