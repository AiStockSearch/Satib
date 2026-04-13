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
});
