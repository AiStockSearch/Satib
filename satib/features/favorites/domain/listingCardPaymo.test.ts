import { buildPaymosItemFromListingCard } from './listingCardPaymo';

describe('buildPaymosItemFromListingCard', () => {
  it('maps minimal card', () => {
    expect(
      buildPaymosItemFromListingCard({
        id: '  ad1  ',
        title: '  T  ',
        priceText: ' 100 ',
        subtitle: ' loc ',
      })
    ).toEqual({
      id: 'ad1',
      label: 'T',
      meta: {
        priceText: '100',
        imageUri: '',
        location: 'loc',
      },
    });
  });

  it('uses id as label when title empty', () => {
    expect(buildPaymosItemFromListingCard({ id: 'x', title: '   ' })).toMatchObject({
      id: 'x',
      label: 'x',
    });
  });
});
