import { mapPaymosToFavorite } from './favoritesMapping';

describe('mapPaymosToFavorite', () => {
  it('builds favorite card display via listingDisplay factories', () => {
    const vm = mapPaymosToFavorite({
      item: {
        id: 'paymos-1',
        label: 'Smartphone',
        meta: {
          price: 4200000,
          currency: 'UZS',
          city: 'Ташкент',
          region: 'Юнусабад',
          paidStatus: ['TOP'],
        },
      } as any,
      isLiked: true,
      defaultImageUri: 'https://fallback/image.png',
      fallbackTitle: 'Объявление',
    });

    expect(vm.id).toBe('paymos-1');
    expect(vm.priceKind).toBe('fixed');
    expect(vm.priceText).toBe('4 200 000 сум');
    expect(vm.subtitle).toBe('Ташкент, Юнусабад');
    expect(vm.badge).toBe('Продвижение');
  });
});
