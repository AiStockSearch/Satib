import { validateDraftLocationForStep1 } from '../validate/validateDraftLocationForStep1';

describe('validateDraftLocationForStep1', () => {
  it('requires label and finite coords', () => {
    expect(
      validateDraftLocationForStep1({
        addressLabel: 'x',
        latitude: 1,
        longitude: 2,
      }),
    ).toBe(true);
    expect(
      validateDraftLocationForStep1({
        addressLabel: '',
        latitude: 1,
        longitude: 2,
      }),
    ).toBe(false);
  });

  it('rejects whitespace-only label', () => {
    expect(
      validateDraftLocationForStep1({
        addressLabel: '   \n\t',
        latitude: 1,
        longitude: 2,
      }),
    ).toBe(false);
  });

  it('rejects null or non-finite coordinates', () => {
    expect(
      validateDraftLocationForStep1({
        addressLabel: 'a',
        latitude: null,
        longitude: 1,
      }),
    ).toBe(false);
    expect(
      validateDraftLocationForStep1({
        addressLabel: 'a',
        latitude: 1,
        longitude: null,
      }),
    ).toBe(false);
    expect(
      validateDraftLocationForStep1({
        addressLabel: 'a',
        latitude: Number.NaN,
        longitude: 1,
      }),
    ).toBe(false);
    expect(
      validateDraftLocationForStep1({
        addressLabel: 'a',
        latitude: 1,
        longitude: Number.POSITIVE_INFINITY,
      }),
    ).toBe(false);
  });
});
