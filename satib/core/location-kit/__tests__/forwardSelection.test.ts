import { selectBestForwardHit } from '../resolve/forwardSelection';

describe('selectBestForwardHit', () => {
  it('returns first rich candidate when house is not specified', () => {
    const result = selectBestForwardHit('Ташкент Навои', [
      {
        latitude: 1,
        longitude: 2,
        displayName: 'A',
        cityName: 'T',
      },
      {
        latitude: 3,
        longitude: 4,
        displayName: 'B',
        countryCode: 'UZ',
        districtName: 'Мирзо-Улугбекский район',
        cityName: 'Ташкент',
        street: 'Навои',
        houseNumber: '5',
        postalCode: '100000',
      },
    ]);
    expect(result?.displayName).toBe('B');
  });

  it('requires exact house match when house is provided in query', () => {
    const result = selectBestForwardHit('Ташкент Навои дом 10', [
      {
        latitude: 1,
        longitude: 2,
        displayName: 'Wrong',
        houseNumber: '5',
        street: 'Навои',
      },
      {
        latitude: 3,
        longitude: 4,
        displayName: 'Correct',
        houseNumber: '10',
        street: 'Навои',
      },
    ]);
    expect(result?.displayName).toBe('Correct');
  });
});
