import { composeListingAddressLabel } from './composeListingAddressLabel';

describe('composeListingAddressLabel', () => {
  it('joins street, house, apt and tail parts', () => {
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
      'Троицкая улица, д. 18, кв. 19, Тверской район, Москва, Центральный федеральный округ, 103073',
    );
  });

  it('omits empty segments', () => {
    expect(
      composeListingAddressLabel({
        cityName: 'Ташкент',
        street: 'ул. Навои',
      }),
    ).toBe('ул. Навои, Ташкент');
  });

  it('returns empty string when nothing filled', () => {
    expect(composeListingAddressLabel({})).toBe('');
  });
});
