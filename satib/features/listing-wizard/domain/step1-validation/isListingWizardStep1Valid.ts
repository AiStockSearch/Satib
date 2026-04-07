import type { ListingWizardLocation } from '../../model/listingWizardState';

/** Минимум v1: подпись + конечные координаты (RFC § Data Contracts). */
export function isListingWizardStep1Valid(location: ListingWizardLocation): boolean {
  if (location.addressLabel.trim().length === 0) return false;
  const { latitude, longitude } = location;
  if (latitude == null || longitude == null) return false;
  return Number.isFinite(latitude) && Number.isFinite(longitude);
}

