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
  it('uses unified listing display factories for price, address and tone', () => {
    const ad: AdListItemDto = {
      id: '42',
      status: 'ACTIVE',
      paidStatus: [
        {
          id: 'p1',
          code: 'URGENT',
          activeFrom: '2020-01-01T00:00:00.000Z',
          activeUntil: '2099-01-01T00:00:00.000Z',
          autoRenew: false,
          status: 'ACTIVE',
        },
      ],
      title: 'Test',
      isNegotiable: true,
      city_name: 'Ташкент',
      region_name: 'Алмазар',
      photos: [],
    };

    const item = mapAdToHomeItem(ad, 0, copy) as {
      priceText?: string;
      addressText?: string;
      promotionToneKey?: string;
    };

    expect(item.priceText).toBe('Договорная');
    expect(item.addressText).toBe('Ташкент, Алмазар');
    expect(item.promotionToneKey).toBe('caution');
  });

  it('uses standardized address fallback when location fields are missing', () => {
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
    expect(item.subtitle).toBe('Адрес не указан');
  });

  it('falls back to previewUrl when first photo url is empty', () => {
    const ad: AdListItemDto = {
      id: 'img-fallback-1',
      status: 'ACTIVE',
      paidStatus: [],
      photos: [{ id: 'ph-1', position: 0, url: '   ' }],
      previewUrl: 'https://cdn.example.com/fallback.jpg',
    };

    expect(mapAdToHomeItem(ad, 0, copy).image).toEqual({
      uri: 'https://cdn.example.com/fallback.jpg',
    });
  });

  it('passes all valid photos to card image carousel', () => {
    const ad: AdListItemDto = {
      id: 'img-carousel-1',
      status: 'ACTIVE',
      paidStatus: [],
      photos: [
        { id: 'ph-1', position: 0, url: 'https://cdn.example.com/1.jpg' },
        { id: 'ph-2', position: 1, url: 'https://cdn.example.com/2.jpg' },
        { id: 'ph-3', position: 2, url: '   ' },
      ],
      previewUrl: 'https://cdn.example.com/fallback.jpg',
    };

    expect(mapAdToHomeItem(ad, 0, copy).image).toEqual([
      { uri: 'https://cdn.example.com/1.jpg' },
      { uri: 'https://cdn.example.com/2.jpg' },
    ]);
  });

  it('keeps urgent badge priority when urgent and top are both active', () => {
    const ad: AdListItemDto = {
      id: 'badge-priority-1',
      status: 'ACTIVE',
      paidStatus: [
        {
          id: 'p-urgent',
          code: 'URGENT',
          activeFrom: '2020-01-01T00:00:00.000Z',
          activeUntil: '2099-01-01T00:00:00.000Z',
          autoRenew: false,
          status: 'ACTIVE',
        },
        {
          id: 'p-top',
          code: 'TOP',
          activeFrom: '2020-01-01T00:00:00.000Z',
          activeUntil: '2099-01-01T00:00:00.000Z',
          autoRenew: false,
          status: 'ACTIVE',
        },
      ],
    };

    const item = mapAdToHomeItem(ad, 0, copy);
    expect(item.badge).toBe(copy.urgentBadge);
    expect(item.promotionCodes).toEqual(['URGENT', 'TOP']);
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

  it('filters out inactive paidStatus entries by time window', () => {
    const ad: AdListItemDto = {
      id: 'time-filter-1',
      status: 'ACTIVE',
      paidStatus: [
        {
          id: 'expired-urgent',
          code: 'URGENT',
          activeFrom: '2020-01-01T00:00:00.000Z',
          activeUntil: '2020-01-02T00:00:00.000Z',
          autoRenew: false,
          status: 'ACTIVE',
        },
        {
          id: 'active-top',
          code: 'TOP',
          activeFrom: '2020-01-01T00:00:00.000Z',
          activeUntil: '2099-01-01T00:00:00.000Z',
          autoRenew: false,
          status: 'ACTIVE',
        },
      ],
    };

    const item = mapAdToHomeItem(ad, 0, copy);
    expect(item.promotionCodes).toEqual(['TOP']);
    expect(item.badge).toBe(copy.highlightedBadge);
  });

  it('uses negotiable price when dto has no price signals', () => {
    const ad: AdListItemDto = {
      id: 'missing-price',
      status: 'ACTIVE',
      paidStatus: [],
    };

    const item = mapAdToHomeItem(ad, 0, copy);

    expect(item.priceKind).toBe('negotiable');
    expect(item.priceText).toBe(copy.negotiablePriceLabel);
  });
});
