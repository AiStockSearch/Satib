import type { AdListItemDto } from '@/api/ads';

import { mapAdToHomeItem } from '../homeAdsMapper';

const copy = {
  fallbackTitle: 'Без названия',
  urgentBadge: 'Срочно',
  highlightedBadge: 'Топ',
  negotiablePriceLabel: 'Договорная',
  exchangePriceLabel: 'Обмен',
  freePriceLabel: 'Бесплатно',
};

describe('homeSubcategories mapper parity', () => {
  it('uses shared display contract for fallback title/address/price', () => {
    const ad: AdListItemDto = {
      id: '1',
      status: 'ACTIVE',
      paidStatus: [],
      title: '',
      city_name: 'Ташкент',
      price: 1000,
      currency: 'сум',
    };

    const item = mapAdToHomeItem(ad, 0, copy);

    expect(item.title).toBe(copy.fallbackTitle);
    expect(item.subtitle).toBe('Ташкент');
    expect(item.addressText).toBe('Ташкент');
    expect(item.priceKind).toBe('fixed');
    expect(item.priceText).toBe('1 000 сум');
  });

  it.each([
    ['free', { isFree: true }, 'free', copy.freePriceLabel],
    ['exchange', { isExchange: true }, 'exchange', copy.exchangePriceLabel],
    ['negotiable', { isNegotiable: true }, 'negotiable', copy.negotiablePriceLabel],
    ['fixed', { price: 2000, currency: 'сум' }, 'fixed', '2 000 сум'],
  ] as const)(
    'maps %s mode consistently for HomeSubcategories cards',
    (_, patch, expectedKind, expectedText) => {
      const ad: AdListItemDto = {
        id: `mode-${expectedKind}`,
        status: 'ACTIVE',
        paidStatus: [],
        title: 'Тест',
        ...patch,
      };

      const item = mapAdToHomeItem(ad, 0, copy);
      expect(item.priceKind).toBe(expectedKind);
      expect(item.priceText).toBe(expectedText);
    }
  );
});
