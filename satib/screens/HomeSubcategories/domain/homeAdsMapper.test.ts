import type { AdListItemDto } from '@/api/ads';

import { mapAdToHomeItem } from './homeAdsMapper';

const copy = {
  fallbackTitle: 'Объявление',
  urgentBadge: 'Срочно',
  highlightedBadge: 'Топ',
  negotiablePriceLabel: 'Договорная',
  exchangePriceLabel: 'Обмен',
  freePriceLabel: 'Бесплатно',
};

describe('mapAdToHomeItem', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('returns images/addressText/promotionToneKey while keeping legacy fields', () => {
    const ad: AdListItemDto = {
      id: '42',
      status: 'ACTIVE',
      paidStatus: [],
      title: 'Test ad',
      city_name: 'Ташкент',
      photos: [{ id: 'p1', position: 0, url: 'https://cdn.example.com/ad-1.jpg' }],
    };

    const item = mapAdToHomeItem(ad, 0, copy);

    expect(item.images).toEqual([
      { uri: 'https://cdn.example.com/ad-1.jpg' },
    ]);
    expect(item.addressText).toBe('Ташкент');
    expect(item.promotionToneKey).toBe('neutral');

    // Legacy compatibility: текущий маппер продолжает заполнять старые поля.
    expect(item.image).toEqual({ uri: 'https://cdn.example.com/ad-1.jpg' });
    expect(item.subtitle).toBe('Ташкент');
  });

  it('builds fixed/negotiable/free/exchange prices via listingDisplay factory', () => {
    const fixedAd: AdListItemDto = {
      id: 'fixed-1',
      status: 'ACTIVE',
      paidStatus: [],
      price: 1250000,
      currency: 'UZS',
    };
    const negotiableAd: AdListItemDto = {
      id: 'negotiable-1',
      status: 'ACTIVE',
      paidStatus: [],
      isNegotiable: true,
    };
    const freeAd: AdListItemDto = {
      id: 'free-1',
      status: 'ACTIVE',
      paidStatus: [],
      isFree: true,
    };
    const exchangeAd: AdListItemDto = {
      id: 'exchange-1',
      status: 'ACTIVE',
      paidStatus: [],
      isExchange: true,
    };

    const fixed = mapAdToHomeItem(fixedAd, 0, copy);
    const negotiable = mapAdToHomeItem(negotiableAd, 0, copy);
    const free = mapAdToHomeItem(freeAd, 0, copy);
    const exchange = mapAdToHomeItem(exchangeAd, 0, copy);

    expect(fixed.priceKind).toBe('fixed');
    expect(fixed.priceText).toMatch(/сум/i);

    expect(negotiable.priceKind).toBe('negotiable');
    expect(negotiable.priceText).toBe(copy.negotiablePriceLabel);

    expect(free.priceKind).toBe('free');
    expect(free.priceText).toBe(copy.freePriceLabel);

    expect(exchange.priceKind).toBe('exchange');
    expect(exchange.priceText).toBe(copy.exchangePriceLabel);
  });

  it('builds addressText with factory fallback order', () => {
    const ad: AdListItemDto = {
      id: 'address-fallback',
      status: 'ACTIVE',
      paidStatus: [],
      city_name: 'Ташкент',
      region_name: 'Юнусабад',
      addressRaw: '',
      address: '',
    };

    const item = mapAdToHomeItem(ad, 0, copy);

    expect(item.addressText).toBe('Ташкент, Юнусабад');
    expect(item.subtitle).toBe('Ташкент, Юнусабад');
  });

  it('keeps first image in legacy image and full list in images', () => {
    const ad: AdListItemDto = {
      id: 'many-photos',
      status: 'ACTIVE',
      paidStatus: [],
      photos: [
        { id: 'p1', position: 0, url: 'https://cdn.example.com/1.jpg' },
        { id: 'p2', position: 1, url: 'https://cdn.example.com/2.jpg' },
        { id: 'p3', position: 2, url: 'https://cdn.example.com/3.jpg' },
      ],
    };

    const item = mapAdToHomeItem(ad, 0, copy);

    expect(item.images).toHaveLength(3);
    expect(item.image).toEqual(item.images?.[0]);
  });

  it('uses previewUrl when photos are empty or invalid', () => {
    const ad: AdListItemDto = {
      id: 'preview-fallback',
      status: 'ACTIVE',
      paidStatus: [],
      photos: [
        { id: 'p1', position: 0, url: '   ' },
        { id: 'p2', position: 1 },
      ],
      previewUrl: 'https://cdn.example.com/preview.jpg',
    };

    const item = mapAdToHomeItem(ad, 0, copy);

    expect(item.images).toEqual([{ uri: 'https://cdn.example.com/preview.jpg' }]);
    expect(item.image).toEqual({ uri: 'https://cdn.example.com/preview.jpg' });
  });

  it('returns undefined images when no valid sources exist', () => {
    const ad: AdListItemDto = {
      id: 'no-images',
      status: 'ACTIVE',
      paidStatus: [],
      photos: [
        { id: 'p1', position: 0, url: '' },
        { id: 'p2', position: 1, url: '   ' },
      ],
      previewUrl: '   ',
    };

    const item = mapAdToHomeItem(ad, 0, copy);

    expect(item.images).toBeUndefined();
    expect(item.image).toBeUndefined();
  });

  it('keeps only currently active paidStatus intervals', () => {
    const nowIso = '2026-04-14T10:00:00.000Z';
    jest.spyOn(Date, 'now').mockReturnValue(new Date(nowIso).getTime());

    const ad: AdListItemDto = {
      id: '77',
      status: 'ACTIVE',
      title: 'Promo ad',
      paidStatus: [
        {
          code: 'TOP',
          activeFrom: '2026-04-14T08:00:00.000Z',
          activeUntil: '2026-04-14T12:00:00.000Z',
        },
        {
          code: 'URGENT',
          activeFrom: '2026-04-14T10:01:00.000Z',
          activeUntil: '2026-04-14T12:00:00.000Z',
        },
        {
          code: 'AD_HIGHLIGHT',
          activeFrom: '2026-04-14T08:00:00.000Z',
          activeUntil: '2026-04-14T09:59:59.000Z',
        },
        {
          code: 'PRICE_HIGHLIGHT',
        },
      ],
    };

    const item = mapAdToHomeItem(ad, 0, copy);

    expect(item.promotionCodes).toEqual(['TOP', 'PRICE_HIGHLIGHT']);
    expect(item.badge).toBe('Топ');
  });

  it('normalizes and deduplicates paidStatus codes', () => {
    jest.spyOn(Date, 'now').mockReturnValue(new Date('2026-04-14T10:00:00.000Z').getTime());

    const ad: AdListItemDto = {
      id: '88',
      status: 'ACTIVE',
      title: 'Dedup ad',
      paidStatus: [
        { code: ' top ' },
        { code: 'TOP' },
        { code: ' urgent ' },
        { code: 'Urgent' },
      ],
    };

    const item = mapAdToHomeItem(ad, 0, copy);

    expect(item.promotionCodes).toEqual(['TOP', 'URGENT']);
    expect(item.badge).toBe('Срочно');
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
