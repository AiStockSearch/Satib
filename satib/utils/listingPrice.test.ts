import { resolveListingPriceHintFromListDto, resolveListingPriceKindFromFlags } from './listingPrice';

describe('listingPrice', () => {
  describe('resolveListingPriceKindFromFlags', () => {
    it('prefers free over exchange/negotiable', () => {
      expect(resolveListingPriceKindFromFlags({ isFree: true, isExchange: true, isNegotiable: true })).toBe('free');
    });

    it('prefers exchange over negotiable', () => {
      expect(resolveListingPriceKindFromFlags({ isFree: false, isExchange: true, isNegotiable: true })).toBe(
        'exchange'
      );
    });

    it('returns fixed when no flags are set', () => {
      expect(resolveListingPriceKindFromFlags({})).toBe('fixed');
      expect(resolveListingPriceKindFromFlags({ isFree: false, isExchange: false, isNegotiable: false })).toBe('fixed');
    });
  });

  describe('resolveListingPriceHintFromListDto', () => {
    const labels = {
      free: 'Бесплатно',
      exchange: 'Обмен',
      negotiable: 'Договорная',
      missing: 'Цена не указана',
    } as const;

    it('returns free label when isFree', () => {
      const res = resolveListingPriceHintFromListDto(
        { isFree: true, price: undefined, currency: 'UZS' },
        { labels, formatFixed: () => 'FIXED' }
      );
      expect(res).toEqual({ kind: 'free', text: 'Бесплатно' });
    });

    it('returns exchange label when isExchange', () => {
      const res = resolveListingPriceHintFromListDto(
        { isExchange: true, price: undefined, currency: 'UZS' },
        { labels, formatFixed: () => 'FIXED' }
      );
      expect(res).toEqual({ kind: 'exchange', text: 'Обмен' });
    });

    it('returns negotiable label when isNegotiable', () => {
      const res = resolveListingPriceHintFromListDto(
        { isNegotiable: true, price: undefined, currency: 'UZS' },
        { labels, formatFixed: () => 'FIXED' }
      );
      expect(res).toEqual({ kind: 'negotiable', text: 'Договорная' });
    });

    it('formats fixed price with currency when amount is present', () => {
      const formatFixed = jest.fn((amount: number, currency: string) => `${amount}:${currency}`);
      const res = resolveListingPriceHintFromListDto({ price: 1200, currency: 'UZS' }, { labels, formatFixed });
      expect(res).toEqual({ kind: 'fixed', text: '1200:UZS' });
      expect(formatFixed).toHaveBeenCalledWith(1200, 'UZS');
    });

    it('trims currency before passing to formatter', () => {
      const formatFixed = jest.fn((amount: number, currency: string) => `${amount}:${currency}`);
      const res = resolveListingPriceHintFromListDto({ price: 1200, currency: '  UZS ' }, { labels, formatFixed });
      expect(res).toEqual({ kind: 'fixed', text: '1200:UZS' });
      expect(formatFixed).toHaveBeenCalledWith(1200, 'UZS');
    });

    it('returns unknown + missing label when no flags and no finite price', () => {
      const res = resolveListingPriceHintFromListDto({ price: undefined, currency: undefined }, { labels, formatFixed: () => 'FIXED' });
      expect(res).toEqual({ kind: 'unknown', text: 'Цена не указана' });
    });
  });
});

