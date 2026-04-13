import { resolveAdsRegionFromLocation } from '../domain/resolve-ads-region/resolveAdsRegionFromLocation';

describe('resolveAdsRegionFromLocation', () => {
  it('resolves by known region_code', () => {
    const res = resolveAdsRegionFromLocation({ regionCode: 'tashkent', regionNameRu: null });
    expect(res).toEqual({ region: 'TASHKENT', source: 'by_code' });
  });

  it('falls back to region_name_ru when code is unknown', () => {
    const res = resolveAdsRegionFromLocation({ regionCode: 'toshkent_shahri', regionNameRu: 'Ташкент' });
    expect(res).toEqual({ region: 'TASHKENT', source: 'by_name' });
  });

  it('returns null when both code and name are not recognized', () => {
    const res = resolveAdsRegionFromLocation({ regionCode: 'unknown', regionNameRu: 'Неизвестный регион' });
    expect(res).toEqual({ region: null, source: 'not_found' });
  });
});
