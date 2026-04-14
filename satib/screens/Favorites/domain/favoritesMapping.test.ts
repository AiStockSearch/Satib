import { mapPaymosToFavorite } from './favoritesMapping';
import type { PaymosItem } from '@/core/datastore/types';

type PaymosItemInput = Partial<PaymosItem> & Record<string, unknown>;

function createPaymosItem(overrides: PaymosItemInput): PaymosItem {
  const { id = 'paymos-default', label = '', ...rest } = overrides;
  return {
    id: String(id),
    label: typeof label === 'string' ? label : 'Listing',
    ...rest,
  };
}

describe('mapPaymosToFavorite', () => {
  it('builds favorite card display via listingDisplay factories', () => {
    const vm = mapPaymosToFavorite({
      item: createPaymosItem({
        id: 'paymos-1',
        label: 'Smartphone',
        meta: {
          price: 4200000,
          currency: 'UZS',
          city: 'Ташкент',
          region: 'Юнусабад',
          paidStatus: ['TOP'],
        },
      }),
      isLiked: true,
      defaultImageUri: 'https://fallback/image.png',
      fallbackTitle: 'Объявление',
    });

    expect(vm.id).toBe('paymos-1');
    expect(vm.priceKind).toBe('fixed');
    expect(vm.priceText).toBe('4 200 000 сум');
    expect(vm.subtitle).toBe('Ташкент, Юнусабад');
    expect(vm.addressText).toBe('Ташкент, Юнусабад');
    expect(vm.promotionToneKey).toBe('caution');
    expect(vm.badge).toBe('Продвижение');
  });

  it('normalizes and deduplicates promotion codes from local paymos payload', () => {
    const vm = mapPaymosToFavorite({
      item: createPaymosItem({
        id: 'paymos-2',
        label: 'Bike',
        meta: {
          paidStatus: [' TOP ', { code: 'urgent' }, { serviceCode: 'TOP' }, 'urgent'],
          city: 'Самарканд',
        },
      }),
      isLiked: false,
      defaultImageUri: 'https://fallback/image.png',
      fallbackTitle: 'Объявление',
    });

    expect(vm.promotionCodes).toEqual(['TOP', 'urgent']);
    expect(vm.promotionToneKey).toBe('caution');
    expect(vm.addressText).toBe('Самарканд');
  });

  it('keeps promotion codes unique case-insensitively in output vm', () => {
    const vm = mapPaymosToFavorite({
      item: createPaymosItem({
        id: 'paymos-3',
        label: 'Camera',
        promotionCodes: [' top ', 'TOP', 'Urgent', 'urgent', ''],
        meta: {
          city: 'Бухара',
        },
      }),
      isLiked: false,
      defaultImageUri: 'https://fallback/image.png',
      fallbackTitle: 'Объявление',
    });

    expect(vm.promotionCodes).toEqual(['top', 'Urgent']);
  });

  it('supports legacy meta fallbacks for amount and imageUri', () => {
    const vm = mapPaymosToFavorite({
      item: createPaymosItem({
        id: 'paymos-legacy-meta',
        label: 'Legacy meta title',
        meta: {
          amount: '123000',
          currencyCode: 'UZS',
          imageUri: 'https://legacy/meta-image.png',
          location: 'Legacy location',
          paidStatus: ['TOP'],
        },
      }),
      isLiked: true,
      defaultImageUri: 'https://fallback/image.png',
      fallbackTitle: 'Объявление',
    });

    expect(vm.priceText).toBe('123 000 сум');
    expect(vm.imageUri).toBe('https://legacy/meta-image.png');
    expect(vm.addressText).toBe('Legacy location');
  });

  it('supports legacy record fallbacks for priceValue, photo, name and address', () => {
    const vm = mapPaymosToFavorite({
      item: createPaymosItem({
        id: 'paymos-legacy-record',
        price: undefined,
        priceValue: 99000,
        name: 'Legacy name',
        photo: 'https://legacy/record-photo.png',
        address: 'Legacy record address',
        meta: {},
      }),
      isLiked: false,
      defaultImageUri: 'https://fallback/image.png',
      fallbackTitle: 'Объявление',
    });

    expect(vm.priceText).toBe('99 000 сум');
    expect(vm.imageUri).toBe('https://legacy/record-photo.png');
    expect(vm.title).toBe('Legacy name');
    expect(vm.addressText).toBe('Legacy record address');
  });

  it('supports legacy record cover fallback for image', () => {
    const vm = mapPaymosToFavorite({
      item: createPaymosItem({
        id: 'paymos-legacy-cover',
        title: 'Cover listing',
        cover: 'https://legacy/record-cover.png',
        meta: {},
      }),
      isLiked: false,
      defaultImageUri: 'https://fallback/image.png',
      fallbackTitle: 'Объявление',
    });

    expect(vm.imageUri).toBe('https://legacy/record-cover.png');
    expect(vm.title).toBe('Cover listing');
  });

  it('treats boolean and numeric free/exchange flags as valid price mode signals', () => {
    const freeVm = mapPaymosToFavorite({
      item: createPaymosItem({
        id: 'paymos-free-bool',
        label: 'Free item',
        isFree: true,
      }),
      isLiked: false,
      defaultImageUri: 'https://fallback/image.png',
      fallbackTitle: 'Объявление',
    });

    const exchangeVm = mapPaymosToFavorite({
      item: createPaymosItem({
        id: 'paymos-exchange-num',
        label: 'Exchange item',
        isExchange: 1,
      }),
      isLiked: false,
      defaultImageUri: 'https://fallback/image.png',
      fallbackTitle: 'Объявление',
    });

    expect(freeVm.priceKind).toBe('free');
    expect(exchangeVm.priceKind).toBe('exchange');
  });

  it('falls back safely on invalid numeric and promotion values', () => {
    const vm = mapPaymosToFavorite({
      item: createPaymosItem({
        id: 'paymos-invalid-values',
        label: 'Invalid values',
        meta: {
          price: 'invalid-number',
          paidStatus: [null, undefined, { foo: 'bar' }, 0],
        },
      }),
      isLiked: false,
      defaultImageUri: 'https://fallback/image.png',
      fallbackTitle: 'Объявление',
    });

    expect(vm.priceText).toBe('Цена не указана');
    expect(vm.priceKind).toBeUndefined();
    expect(vm.promotionCodes).toEqual([]);
  });
});
