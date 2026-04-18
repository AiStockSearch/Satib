import { buildDetailsParamsFromCard } from './buildDetailsParams';

describe('buildDetailsParamsFromCard', () => {
  it('omits priceHint when priceText is empty', () => {
    expect(buildDetailsParamsFromCard({ itemId: '1', title: 'T', price: { priceText: '   ' } })).toEqual({
      itemId: '1',
      title: 'T',
      priceHint: undefined,
    });
  });

  it('sets unknown priceHint when kind is missing', () => {
    expect(buildDetailsParamsFromCard({ itemId: '1', title: 'T', price: { priceText: 'Обмен' } })).toEqual({
      itemId: '1',
      title: 'T',
      priceHint: { kind: 'unknown', text: 'Обмен' },
    });
  });

  it('sets kind when provided', () => {
    expect(
      buildDetailsParamsFromCard({ itemId: '1', title: 'T', price: { priceText: 'Обмен', priceKind: 'exchange' } })
    ).toEqual({
      itemId: '1',
      title: 'T',
      priceHint: { kind: 'exchange', text: 'Обмен' },
    });
  });
});

