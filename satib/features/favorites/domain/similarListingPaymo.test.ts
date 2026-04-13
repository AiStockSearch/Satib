import { buildPaymosItemFromSimilarListingRow } from './similarListingPaymo';

describe('buildPaymosItemFromSimilarListingRow', () => {
  it('maps row', () => {
    expect(
      buildPaymosItemFromSimilarListingRow({
        id: ' s1 ',
        title: '  T ',
        priceText: '10',
        locationText: 'loc',
        imageUri: 'u',
      })
    ).toEqual({
      id: 's1',
      label: 'T',
      meta: {
        priceText: '10',
        imageUri: 'u',
        location: 'loc',
      },
    });
  });
});
