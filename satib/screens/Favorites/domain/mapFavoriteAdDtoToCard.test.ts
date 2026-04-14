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
    expect(vm.subtitle).toBe('TASHKENT');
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
    expect(vm.title).toBe(fallback);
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
    expect(vm.badge).toBe('Продвижение');
  });
});
