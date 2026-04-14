import { mapFavoriteAdDtoToCard } from './mapFavoriteAdDtoToCard';

describe('mapFavoriteAdDtoToCard', () => {
  const fallback = 'FB';

  it('maps title price previewUrl', () => {
    const vm = mapFavoriteAdDtoToCard({
      dto: {
        id: '1',
        title: 'Camry',
        price: 1_000_000,
        previewUrl: 'https://cdn/x.jpg',
        region: 'TASHKENT',
        photos: [],
      },
      fallbackTitle: fallback,
    });
    expect(vm.id).toBe('1');
    expect(vm.title).toBe('Camry');
    expect(vm.imageUri).toBe('https://cdn/x.jpg');
    expect(vm.images).toEqual(['https://cdn/x.jpg']);
    expect(vm.subtitle).toBe('TASHKENT');
    expect(vm.addressText).toBe('TASHKENT');
    expect(vm.isLiked).toBe(true);
    expect(vm.priceText.length).toBeGreaterThan(0);
  });

  it('uses first photo url when previewUrl missing', () => {
    const vm = mapFavoriteAdDtoToCard({
      dto: {
        id: '2',
        photos: [{ url: 'https://p/1.png' }],
      },
      fallbackTitle: fallback,
    });
    expect(vm.imageUri).toBe('https://p/1.png');
    expect(vm.images).toEqual(['https://p/1.png']);
    expect(vm.title).toBe(fallback);
  });

  it('prefers dto.images and keeps imageUri as first image fallback', () => {
    const vm = mapFavoriteAdDtoToCard({
      dto: {
        id: 'img-1',
        images: [{ url: 'https://img/1.jpg' }, { uri: 'https://img/2.jpg' }, 'https://img/1.jpg'],
        previewUrl: 'https://img/preview.jpg',
        photos: [{ url: 'https://img/photo.jpg' }],
      },
      fallbackTitle: fallback,
    });

    expect(vm.images).toEqual([
      'https://img/1.jpg',
      'https://img/2.jpg',
      'https://img/photo.jpg',
      'https://img/preview.jpg',
    ]);
    expect(vm.imageUri).toBe('https://img/1.jpg');
  });

  it('maps free/exchange markers and extended location fields', () => {
    const freeVm = mapFavoriteAdDtoToCard({
      dto: {
        id: '3',
        title: 'Gift item',
        isFree: true,
        city: 'Nukus',
      },
      fallbackTitle: fallback,
    });
    expect(freeVm.priceKind).toBe('free');
    expect(freeVm.priceText).toBe('Бесплатно');
    expect(freeVm.subtitle).toBe('Nukus');

    const exchangeVm = mapFavoriteAdDtoToCard({
      dto: {
        id: '4',
        title: 'Swap item',
        dealType: 'exchange',
        address: 'улица Амира Темура',
      },
      fallbackTitle: fallback,
    });
    expect(exchangeVm.priceKind).toBe('exchange');
    expect(exchangeVm.priceText).toBe('Обмен');
    expect(exchangeVm.subtitle).toBe('улица Амира Темура');
  });

  it('builds subtitle from snake_case location fields', () => {
    const vm = mapFavoriteAdDtoToCard({
      dto: {
        id: '5',
        title: 'Flat',
        city_name: 'Ташкент',
        district_name: 'Алмазарский р-н',
      },
      fallbackTitle: fallback,
    });
    expect(vm.subtitle).toBe('Ташкент, Алмазарский р-н');
  });

  it('builds display fields via listingDisplay factories', () => {
    const vm = mapFavoriteAdDtoToCard({
      dto: {
        id: '6',
        title: 'Promo listing',
        price: 12_500,
        currency: 'UZS',
        city_name: 'Самарканд',
        district_name: 'Сиаб',
        paidStatus: [{ code: 'TOP' }],
      },
      fallbackTitle: fallback,
    });

    expect(vm.priceKind).toBe('fixed');
    expect(vm.priceText).toBe('12 500 сум');
    expect(vm.subtitle).toBe('Самарканд, Сиаб');
    expect(vm.addressText).toBe('Самарканд, Сиаб');
    expect(vm.badge).toBeUndefined();
    expect(vm.promotionToneKey).toBe('caution');
  });

  it('prefers meta overrides for merged source fields', () => {
    const vm = mapFavoriteAdDtoToCard({
      dto: {
        id: 'meta-1',
        title: 'Meta',
        city_name: 'DTO City',
        region: 'DTO Region',
        currency: 'USD',
        paidStatus: ['VIP'],
        meta: {
          city_name: 'Meta City',
          region: 'Meta Region',
          currency: 'UZS',
          paidStatus: ['TOP'],
        },
      },
      fallbackTitle: fallback,
    });

    expect(vm.subtitle).toBe('Meta City, Meta Region');
    expect(vm.addressText).toBe('Meta City, Meta Region');
    expect(vm.priceText).toBe('Цена не указана');
    expect(vm.promotionCodes).toEqual(['TOP']);
  });

  it('parses boolean flags from string and number values', () => {
    const freeFromString = mapFavoriteAdDtoToCard({
      dto: {
        id: 'bool-1',
        title: 'Free',
        isFree: ' true ',
      },
      fallbackTitle: fallback,
    });
    expect(freeFromString.priceKind).toBe('free');

    const exchangeFromNumber = mapFavoriteAdDtoToCard({
      dto: {
        id: 'bool-2',
        title: 'Exchange',
        exchange: 1,
      },
      fallbackTitle: fallback,
    });
    expect(exchangeFromNumber.priceKind).toBe('exchange');
  });

  it('supports promotionCodes from multiple sources with trim and dedup', () => {
    const directCodesVm = mapFavoriteAdDtoToCard({
      dto: {
        id: 'promo-1',
        title: 'Direct',
        promotionCodes: [' TOP ', 'VIP', 'TOP', ''],
      },
      fallbackTitle: fallback,
    });
    expect(directCodesVm.promotionCodes).toEqual(['TOP', 'VIP']);

    const paidStatusCodesVm = mapFavoriteAdDtoToCard({
      dto: {
        id: 'promo-2',
        title: 'Paid',
        paidStatus: ['  HOT  ', { code: 'TOP' }, { serviceCode: ' HOT ' }, null],
      },
      fallbackTitle: fallback,
    });
    expect(paidStatusCodesVm.promotionCodes).toEqual(['HOT', 'TOP']);
  });

  it('preserves price text semantics for negotiable and missing', () => {
    const negotiableVm = mapFavoriteAdDtoToCard({
      dto: {
        id: '7',
        title: 'Negotiable',
        priceKind: 'negotiable',
      },
      fallbackTitle: fallback,
    });

    expect(negotiableVm.priceKind).toBe('negotiable');
    expect(negotiableVm.priceText).toBe('Договорная');

    const missingVm = mapFavoriteAdDtoToCard({
      dto: {
        id: '8',
        title: 'No price',
      },
      fallbackTitle: fallback,
    });

    expect(missingVm.priceKind).toBeUndefined();
    expect(missingVm.priceText).toBe('Цена не указана');
  });
});
