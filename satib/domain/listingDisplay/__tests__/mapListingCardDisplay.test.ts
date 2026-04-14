import { mapListingCardDisplay } from '@/domain/listingDisplay';

describe('mapListingCardDisplay', () => {
  it('returns validated title/address and factory-based price/tone', () => {
    const vm = mapListingCardDisplay({
      id: 'ad-1',
      titleText: '   ',
      images: ['https://x/a.jpg'],
      addressInput: { addressRaw: '', city: 'Ташкент', region: '' },
      priceInput: {
        mode: 'exchange',
        amount: undefined,
        currency: 'UZS',
        paidStatusCodes: ['top'],
      },
      promotionInput: { promotedNow: true, paidStatusCodes: ['top'] },
      fallbackTitle: 'Без названия',
    });

    expect(vm.titleText).toBe('Без названия');
    expect(vm.addressText).toBe('Ташкент');
    expect(vm.price.kind).toBe('exchange');
    expect(vm.promotion.toneKey).toBe('active');
  });
});
