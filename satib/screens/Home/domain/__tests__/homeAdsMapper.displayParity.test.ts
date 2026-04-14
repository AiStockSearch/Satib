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

describe('homeAdsMapper display parity', () => {
  it('does not append duplicated currency when fixed price is already formatted', () => {
    const ad: AdListItemDto = {
      id: '1',
      status: 'ACTIVE',
      paidStatus: [],
      title: 'A',
      price: 250000,
      currency: 'сум',
    };

    const item = mapAdToHomeItem(ad, 0, copy);
    expect(item.priceText).toBe('250 000 сум');
  });

  it('maps normalized title/address/price/promotion fields through shared display adapter', () => {
    const ad: AdListItemDto = {
      id: '2',
      status: 'ADVERTISED',
      paidStatus: [],
      title: '   ',
      city_name: 'Ташкент',
      isExchange: true,
    };

    const item = mapAdToHomeItem(ad, 0, copy) as {
      title: string;
      subtitle: string;
      addressText?: string;
      priceKind?: string;
      priceText?: string;
      promotionToneKey?: string;
    };

    expect(item.title).toBe(copy.fallbackTitle);
    expect(item.subtitle).toBe('Ташкент');
    expect(item.addressText).toBe('Ташкент');
    expect(item.priceKind).toBe('exchange');
    expect(item.priceText).toBe('Обмен');
    expect(item.promotionToneKey).toBe('active');
  });

  it.each([
    ['free', { isFree: true }, 'free', copy.freePriceLabel],
    ['exchange', { isExchange: true }, 'exchange', copy.exchangePriceLabel],
    ['negotiable', { isNegotiable: true }, 'negotiable', copy.negotiablePriceLabel],
    ['fixed', { price: 1000, currency: 'сум' }, 'fixed', '1 000 сум'],
  ] as const)(
    'maps %s mode consistently for Home cards',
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
