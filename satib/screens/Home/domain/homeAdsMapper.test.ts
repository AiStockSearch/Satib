import type { AdListItemDto } from '@/api/ads';

import { mapAdToHomeItem, resolveAdSubtitle } from './homeAdsMapper';

const copy = {
  fallbackTitle: 'Объявление',
  urgentBadge: 'Срочно',
  highlightedBadge: 'Топ',
  negotiablePriceLabel: 'Договорная',
  exchangePriceLabel: 'Обмен',
  freePriceLabel: 'Бесплатно',
};

describe('resolveAdSubtitle', () => {
  const base: AdListItemDto = {
    id: '1',
    status: 'ACTIVE',
    paidStatus: [],
  };

  it('prefers address chain over category', () => {
    expect(
      resolveAdSubtitle({
        ...base,
        city_name: 'Ташкент',
        category: 'Недвижимость',
      })
    ).toBe('Ташкент');
  });

  it('falls back to category when location fields are empty', () => {
    expect(resolveAdSubtitle({ ...base, category: 'Ноутбуки' })).toBe('Ноутбуки');
  });

  it('uses location_line when address fields are empty', () => {
    expect(resolveAdSubtitle({ ...base, location_line: '  Центр  ' })).toBe('Центр');
  });

  it('prefers normalized address over addressRaw when both are set', () => {
    expect(
      resolveAdSubtitle({
        ...base,
        address: 'Uzbekistan, Tashkent, …',
        addressRaw: 'сырой адрес из формы',
      })
    ).toBe('Uzbekistan, Tashkent, …');
  });

  it('joins city_name and district_name', () => {
    expect(
      resolveAdSubtitle({
        ...base,
        city_name: 'Ташкент',
        district_name: 'Алмазарский р-н',
      })
    ).toBe('Ташкент, Алмазарский р-н');
  });

  it('joins region_name and city_name when they differ (no address)', () => {
    expect(
      resolveAdSubtitle({
        ...base,
        region_name: 'Tashkent',
        city_name: 'Chilonzor',
      })
    ).toBe('Tashkent, Chilonzor');
  });

  it('returns empty string when nothing is available', () => {
    expect(resolveAdSubtitle(base)).toBe('');
  });
});

describe('mapAdToHomeItem', () => {
  it('maps subtitle from category when address fields are missing', () => {
    const ad: AdListItemDto = {
      id: '42',
      status: 'ACTIVE',
      paidStatus: [],
      title: 'HP Pavilion',
      price: 278878,
      currency: 'UZS',
      category: 'Электроника',
    };
    const item = mapAdToHomeItem(ad, 0, copy);
    expect(item.subtitle).toBe('Электроника');
  });

  it('treats paidStatus PINNED like TOP for badge', () => {
    const ad: AdListItemDto = {
      id: '0e2de844-40d7-4e3f-a476-009187b5a7f8',
      status: 'ACTIVE',
      title: 'iPhone',
      paidStatus: [
        {
          id: 'p1',
          code: 'PINNED',
          activeFrom: '2020-01-01T00:00:00.000Z',
          activeUntil: '2099-01-01T00:00:00.000Z',
          autoRenew: false,
          status: 'ACTIVE',
        },
      ],
    };
    const item = mapAdToHomeItem(ad, 0, copy);
    expect(item.badge).toBe(copy.highlightedBadge);
    expect(item.promotionCodes).toContain('PINNED');
  });

  it('shows TOP badge when isPinned without paid row', () => {
    const ad: AdListItemDto = {
      id: 'x',
      status: 'ACTIVE',
      paidStatus: [],
      isPinned: true,
    };
    expect(mapAdToHomeItem(ad, 0, copy).badge).toBe(copy.highlightedBadge);
  });
});
