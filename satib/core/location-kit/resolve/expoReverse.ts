import * as Location from 'expo-location';

import { logReverseGeocodeStepFailed, sanitizeReverseGeocodeFailureMessage } from '../logging';
import { formatExpoLocationGeocode } from '../normalize/expoPayload';
import type { LocationAddressParts } from '../types';

export async function fetchExpoReverseGeocode(
  latitude: number,
  longitude: number,
  fields: { correlationId?: string; signal?: AbortSignal },
): Promise<LocationAddressParts | null> {
  try {
    if (fields.signal?.aborted) {
      return null;
    }
    const list = await Location.reverseGeocodeAsync({ latitude, longitude });
    const first = list[0];
    if (!first) {
      return null;
    }
    const formatted = formatExpoLocationGeocode(first);
    if (formatted.label.trim().length === 0) {
      return null;
    }
    return {
      label: formatted.label,
      cityName: formatted.cityName || undefined,
      regionName: formatted.regionName || undefined,
      districtName: formatted.districtName || undefined,
      postalCode: formatted.postalCode || undefined,
      street: formatted.street || undefined,
      houseNumber: formatted.houseNumber || undefined,
      countryCode: formatted.countryCode || undefined,
      provider: 'expo',
      coordinateOnly: false,
    };
  } catch (e) {
    logReverseGeocodeStepFailed({
      correlationId: fields.correlationId,
      step: 'expo',
      message: sanitizeReverseGeocodeFailureMessage(e),
    });
    return null;
  }
}
