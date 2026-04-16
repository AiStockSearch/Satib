import { resolveStep5ModeFromDraft } from '../hooks/useCreateListingStepPropsVm';

describe('resolveStep5ModeFromDraft', () => {
  it('switches to exchange when exchange flag enabled', () => {
    expect(
      resolveStep5ModeFromDraft({
        currentMode: 'price',
        exchangePossible: true,
        negotiable: false,
        priceAmount: '',
      }),
    ).toBe('exchange');
  });

  it('returns to price after exchange flag is removed', () => {
    expect(
      resolveStep5ModeFromDraft({
        currentMode: 'exchange',
        exchangePossible: false,
        negotiable: false,
        priceAmount: '',
      }),
    ).toBe('price');
  });

  it('forces price mode when negotiable is enabled', () => {
    expect(
      resolveStep5ModeFromDraft({
        currentMode: 'free',
        exchangePossible: false,
        negotiable: true,
        priceAmount: '',
      }),
    ).toBe('price');
  });

  it('forces price mode when price amount exists in free mode', () => {
    expect(
      resolveStep5ModeFromDraft({
        currentMode: 'free',
        exchangePossible: false,
        negotiable: false,
        priceAmount: '32323',
      }),
    ).toBe('price');
  });
});
