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
});
