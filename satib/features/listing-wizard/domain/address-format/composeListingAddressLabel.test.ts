import { composeListingAddressLabel } from './composeListingAddressLabel';

describe('composeListingAddressLabel', () => {
  it('joins postal, region, city, district, street, house and apartment last', () => {
    expect(
      composeListingAddressLabel({
        street: 'Троицкая улица',
        houseNumber: '18',
        apartment: '19',
        districtName: 'Тверской район',
        cityName: 'Москва',
        regionName: 'Центральный федеральный округ',
        postalCode: '103073',
      }),
    ).toBe(
      '103073, Центральный федеральный округ, Москва, Тверской район, Троицкая улица, 18, кв. 19',
    );
  });

  it('omits empty segments', () => {
    expect(
      composeListingAddressLabel({
        cityName: 'Ташкент',
        street: 'ул. Навои',
      }),
    ).toBe('Ташкент, ул. Навои');
  });

  it('returns empty string when nothing filled', () => {
    expect(composeListingAddressLabel({})).toBe('');
  });
});
