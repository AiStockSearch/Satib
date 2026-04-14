import type { FavoriteAdDto } from '@/api/ads/favoritesApi';
import type { PaymosItem } from '@/core/datastore/types';

import { mapPaymosToFavorite } from '../favoritesMapping';
import { mapFavoriteAdDtoToCard } from '../mapFavoriteAdDtoToCard';

function createDto(overrides: Partial<FavoriteAdDto>): FavoriteAdDto {
  return {
    id: 'dto-1',
    title: '',
    ...overrides,
  };
}

function createPaymosItem(overrides: Partial<PaymosItem> & Record<string, unknown>): PaymosItem {
  return {
    id: 'paymos-1',
    label: '',
    ...overrides,
  } as PaymosItem;
}

describe('favorites display mapping parity', () => {
  const fallbackTitle = 'Без названия';

  it('keeps title/address/price/promotion parity for fixed promoted item', () => {
    const dtoVm = mapFavoriteAdDtoToCard({
      dto: createDto({
        id: '1',
        title: '',
        price: 250000,
        currency: 'UZS',
        city_name: 'Ташкент',
        district_name: 'Юнусабад',
        paidStatus: [{ code: 'TOP' }],
      }),
      fallbackTitle,
    });

    const paymosVm = mapPaymosToFavorite({
      item: createPaymosItem({
        id: '1',
        label: '',
        meta: {
          price: 250000,
          currency: 'UZS',
          city: 'Ташкент',
          region: 'Юнусабад',
          paidStatus: [{ code: 'TOP' }],
        },
      }),
      isLiked: true,
      defaultImageUri: 'https://fallback/image.png',
      fallbackTitle,
    });

    expect(dtoVm.title).toBe(paymosVm.title);
    expect(dtoVm.addressText).toBe(paymosVm.addressText);
    expect(dtoVm.priceKind).toBe(paymosVm.priceKind);
    expect(dtoVm.priceText).toBe(paymosVm.priceText);
    expect(dtoVm.promotionToneKey).toBe(paymosVm.promotionToneKey);
  });

  it('keeps negotiable mapping parity across dto and paymos', () => {
    const dtoVm = mapFavoriteAdDtoToCard({
      dto: createDto({
        id: '2',
        title: '',
        priceKind: 'negotiable',
        city_name: 'Самарканд',
      }),
      fallbackTitle,
    });

    const paymosVm = mapPaymosToFavorite({
      item: createPaymosItem({
        id: '2',
        label: '',
        priceKind: 'negotiable',
        meta: {
          city: 'Самарканд',
        },
      }),
      isLiked: true,
      defaultImageUri: 'https://fallback/image.png',
      fallbackTitle,
    });

    expect(dtoVm.title).toBe(paymosVm.title);
    expect(dtoVm.addressText).toBe(paymosVm.addressText);
    expect(dtoVm.priceKind).toBe(paymosVm.priceKind);
    expect(dtoVm.priceText).toBe(paymosVm.priceText);
    expect(dtoVm.promotionToneKey).toBe(paymosVm.promotionToneKey);
  });

  it('keeps exchange mapping parity across dto and paymos', () => {
    const dtoVm = mapFavoriteAdDtoToCard({
      dto: createDto({
        id: '3',
        title: '',
        dealType: 'exchange',
        city_name: 'Бухара',
      }),
      fallbackTitle,
    });

    const paymosVm = mapPaymosToFavorite({
      item: createPaymosItem({
        id: '3',
        label: '',
        dealType: 'exchange',
        meta: {
          city: 'Бухара',
        },
      }),
      isLiked: true,
      defaultImageUri: 'https://fallback/image.png',
      fallbackTitle,
    });

    expect(dtoVm.title).toBe(paymosVm.title);
    expect(dtoVm.addressText).toBe(paymosVm.addressText);
    expect(dtoVm.priceKind).toBe(paymosVm.priceKind);
    expect(dtoVm.priceText).toBe(paymosVm.priceText);
    expect(dtoVm.promotionToneKey).toBe(paymosVm.promotionToneKey);
  });

  it.each([
    [
      'free',
      { isFree: true, city_name: 'Ташкент' },
      { isFree: true, meta: { city: 'Ташкент' } },
      'free',
      'Бесплатно',
    ],
    [
      'exchange',
      { isExchange: true, city_name: 'Бухара' },
      { isExchange: true, meta: { city: 'Бухара' } },
      'exchange',
      'Обмен',
    ],
    [
      'negotiable',
      { priceKind: 'negotiable', city_name: 'Самарканд' },
      { priceKind: 'negotiable', meta: { city: 'Самарканд' } },
      'negotiable',
      'Договорная',
    ],
    [
      'fixed',
      { price: 1500, currency: 'сум', city_name: 'Ташкент' },
      { meta: { price: 1500, currency: 'сум', city: 'Ташкент' } },
      'fixed',
      '1 500 сум',
    ],
  ] as const)(
    'keeps %s mode parity across dto and paymos',
    (_, dtoPatch, paymosPatch, expectedKind, expectedText) => {
      const dtoVm = mapFavoriteAdDtoToCard({
        dto: createDto({
          id: `dto-${expectedKind}`,
          title: '',
          ...dtoPatch,
        }),
        fallbackTitle,
      });

      const paymosVm = mapPaymosToFavorite({
        item: createPaymosItem({
          id: `paymos-${expectedKind}`,
          label: '',
          ...paymosPatch,
        }),
        isLiked: true,
        defaultImageUri: 'https://fallback/image.png',
        fallbackTitle,
      });

      expect(dtoVm.priceKind).toBe(expectedKind);
      expect(paymosVm.priceKind).toBe(expectedKind);
      expect(dtoVm.priceText).toBe(expectedText);
      expect(paymosVm.priceText).toBe(expectedText);
      expect(dtoVm.title).toBe(paymosVm.title);
      expect(dtoVm.addressText).toBe(paymosVm.addressText);
    }
  );
});
