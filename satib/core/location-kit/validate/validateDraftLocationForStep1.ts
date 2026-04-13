export type Step1LocationLike = {
  addressLabel: string;
  latitude: number | null;
  longitude: number | null;
};

export function validateDraftLocationForStep1(location: Step1LocationLike): boolean {
  if (location.addressLabel.trim().length === 0) return false;
  const { latitude, longitude } = location;
  if (latitude == null || longitude == null) return false;
  return Number.isFinite(latitude) && Number.isFinite(longitude);
}
