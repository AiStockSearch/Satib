import { validateDraftLocationForStep1 } from '@/core/location-kit';

import type { ListingWizardLocation } from '../../model/listingWizardState';

/** Минимум v1: подпись + конечные координаты (RFC § Data Contracts). */
export function isListingWizardStep1Valid(location: ListingWizardLocation): boolean {
  return validateDraftLocationForStep1(location);
}

