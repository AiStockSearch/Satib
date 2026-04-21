import { isListingWizardStep4Valid } from './isListingWizardStep4Valid';

describe('isListingWizardStep4Valid', () => {
  it('returns false for empty/short text', () => {
    expect(isListingWizardStep4Valid('')).toBe(false);
    expect(isListingWizardStep4Valid('   ')).toBe(false);
    expect(isListingWizardStep4Valid('a'.repeat(4))).toBe(false);
    expect(isListingWizardStep4Valid(`  ${'a'.repeat(4)}  `)).toBe(false);
  });

  it('returns true for text with trimmed length >= 5', () => {
    expect(isListingWizardStep4Valid('a'.repeat(5))).toBe(true);
    expect(isListingWizardStep4Valid(`  ${'a'.repeat(5)}  `)).toBe(true);
  });
});

