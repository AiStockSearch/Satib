import {
  buildReverseGeocodeAddressSegments,
  formatReverseGeocodeAddressLabel,
} from './reverseGeocodeAddress';

describe('reverseGeocodeAddress', () => {
  it('builds ordered address segments without duplicates', () => {
    const segments = buildReverseGeocodeAddressSegments({
      city: 'Москва',
      district: 'Мещанский район',
      street: 'Цветной бульвар',
      name: '24 с1',
      postalCode: '127051',
      region: 'Москва',
      country: 'Россия',
    });

    expect(segments).toEqual([
      { kind: 'city', value: 'Москва' },
      { kind: 'district', value: 'Мещанский район' },
      { kind: 'street', value: 'Цветной бульвар' },
      { kind: 'house', value: '24 с1' },
      { kind: 'postalCode', value: '127051' },
      { kind: 'country', value: 'Россия' },
    ]);
  });

  it('formats address as comma-separated label from segments', () => {
    const label = formatReverseGeocodeAddressLabel({
      city: 'Москва',
      district: 'Мещанский район',
      street: 'Цветной бульвар',
      name: '24 с1',
      postalCode: '127051',
      region: 'Москва',
      country: 'Россия',
    });

    expect(label).toBe('Москва, Мещанский район, Цветной бульвар, 24 с1, 127051, Россия');
  });
});
