type LocationInput = {
  latitude?: number | null;
  longitude?: number | null;
  addressLabel?: string | null;
  regionId?: number | null;
  districtId?: number | null;
};

type LocationDraftInput = {
  location?: LocationInput | null;
};

type ResolvedLocationInput = {
  regionId?: number | null;
  districtId?: number | null;
};

function hasFiniteCoordinates(location: LocationInput | null | undefined): boolean {
  return Number.isFinite(location?.latitude) && Number.isFinite(location?.longitude);
}

export function createLocationPolicy() {
  return {
    validateLocation(input: { draft: LocationDraftInput }) {
      const location = input?.draft?.location;
      const hasAddress = String(location?.addressLabel ?? '').trim().length > 0;
      const hasCoords = hasFiniteCoordinates(location);

      if (!hasCoords || !hasAddress) {
        return { isValid: false as const, errorKey: 'missing_location' as const };
      }

      return { isValid: true as const };
    },

    buildLocationFields(input: { draft: LocationDraftInput; resolvedLocation?: ResolvedLocationInput | null }) {
      const location = input?.draft?.location;
      const regionId = input?.resolvedLocation?.regionId ?? location?.regionId ?? null;
      const districtId = input?.resolvedLocation?.districtId ?? location?.districtId ?? null;
      const regionResolveSource = input?.resolvedLocation ? 'resolvedLocation' : 'draft';

      return {
        latitude: location?.latitude ?? null,
        longitude: location?.longitude ?? null,
        address: String(location?.addressLabel ?? '').trim(),
        regionId,
        districtId,
        regionResolveSource,
      };
    },
  };
}
