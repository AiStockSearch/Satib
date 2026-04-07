import { isListingWizardStep1Valid } from './isListingWizardStep1Valid';

describe('isListingWizardStep1Valid', () => {
  it('returns false for empty addressLabel', () => {
    expect(
      isListingWizardStep1Valid({
        addressLabel: '   ',
        latitude: 1,
        longitude: 2,
      }),
    ).toBe(false);
  });

  it('returns false when coordinates null', () => {
    expect(
      isListingWizardStep1Valid({
        addressLabel: 'Ташкент',
        latitude: null,
        longitude: null,
      }),
    ).toBe(false);
  });

  it('returns false for non-finite coordinates', () => {
    expect(
      isListingWizardStep1Valid({
        addressLabel: 'X',
        latitude: NaN,
        longitude: 0,
      }),
    ).toBe(false);
  });

  it('returns true for non-empty label and finite coords', () => {
    expect(
      isListingWizardStep1Valid({
        addressLabel: 'Ташкент, центр',
        latitude: 41.3,
        longitude: 69.28,
      }),
    ).toBe(true);
  });
});

