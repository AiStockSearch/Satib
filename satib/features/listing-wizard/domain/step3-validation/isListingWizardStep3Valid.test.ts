import { isListingWizardStep3Valid } from './isListingWizardStep3Valid';

describe('isListingWizardStep3Valid', () => {
  it('returns false when photoIds is empty', () => {
    expect(isListingWizardStep3Valid({ photoIds: [] })).toBe(false);
  });

  it('returns false when below minPhotos', () => {
    expect(isListingWizardStep3Valid({ photoIds: ['a', 'b'], minPhotos: 3 })).toBe(false);
  });

  it('returns true when reaches minPhotos', () => {
    expect(isListingWizardStep3Valid({ photoIds: ['a', 'b', 'c'], minPhotos: 3 })).toBe(true);
  });
});

