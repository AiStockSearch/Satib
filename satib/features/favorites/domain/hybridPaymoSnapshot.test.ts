import { buildPaymosItemFromHybridSnapshot } from './hybridPaymoSnapshot';

describe('buildPaymosItemFromHybridSnapshot', () => {
  it('maps snapshot with optional fields', () => {
    expect(
      buildPaymosItemFromHybridSnapshot('  id1  ', {
        title: '  Title ',
        priceText: '99',
        imageUri: 'https://x',
        locationLine: 'here',
      })
    ).toEqual({
      id: 'id1',
      label: 'Title',
      meta: {
        priceText: '99',
        imageUri: 'https://x',
        location: 'here',
      },
    });
  });

  it('defaults empty optional meta', () => {
    expect(
      buildPaymosItemFromHybridSnapshot('a', {
        title: '',
        priceText: 'p',
      })
    ).toEqual({
      id: 'a',
      label: 'a',
      meta: {
        priceText: 'p',
        imageUri: '',
        location: '',
      },
    });
  });
});
