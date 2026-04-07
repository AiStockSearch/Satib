import type { ListingWizardStep3ValidationParams } from './types';

export function isListingWizardStep3Valid(params: ListingWizardStep3ValidationParams): boolean {
  const { photoIds, minPhotos = 3 } = params;
  return Array.isArray(photoIds) && photoIds.length >= minPhotos;
}

