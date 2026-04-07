import { LISTING_WIZARD_DESCRIPTION_MIN_LEN } from '../../constants';

export function isListingWizardStep4Valid(description: string): boolean {
  return description.trim().length >= LISTING_WIZARD_DESCRIPTION_MIN_LEN;
}

