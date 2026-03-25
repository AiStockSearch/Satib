import { formatMapPickerPriceForDisplay } from './mapPickerPriceDisplay';

describe('formatMapPickerPriceForDisplay', () => {
  it('заменяет USD на знак $', () => {
    expect(
      formatMapPickerPriceForDisplay({
        priceLabel: '45 000 USD',
        currencySymbol: '$',
      })
    ).toBe('45 000 $');
  });

  it('не дублирует ₽', () => {
    expect(
      formatMapPickerPriceForDisplay({
        priceLabel: '18 000 ₽',
        currencySymbol: '₽',
      })
    ).toBe('18 000 ₽');
  });

  it('не дублирует сум', () => {
    expect(
      formatMapPickerPriceForDisplay({
        priceLabel: '2 583 460 сум',
        currencySymbol: 'сум',
      })
    ).toBe('2 583 460 сум');
  });

  it('добавляет символ, если его не было в строке', () => {
    expect(
      formatMapPickerPriceForDisplay({
        priceLabel: '100 000',
        currencySymbol: '₽',
      })
    ).toBe('100 000 ₽');
  });

  it('без currencySymbol возвращает priceLabel как есть', () => {
    expect(formatMapPickerPriceForDisplay({ priceLabel: ' 10  ' })).toBe('10');
  });
});
