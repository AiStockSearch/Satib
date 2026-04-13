import { useCallback } from 'react';

import { resolveAddressFromLatLng } from '@/core/location-kit';
import { useExternalBrowserFlow } from '@/hooks/useExternalBrowserFlow';
import type { ListingExternalMapInput } from '@/utils/getListingExternalMapUrl';
import { getListingExternalMapUrl } from '@/utils/getListingExternalMapUrl';

type OpenStreetMapCoordinates = {
  latitude: number;
  longitude: number;
};

export function useOpenStreetMap() {
  const { openExternalUrls } = useExternalBrowserFlow({
    onReturn: () => undefined,
    onFailure: () => undefined,
  });

  const openMapByCoordinates = useCallback(
    async ({ latitude, longitude }: OpenStreetMapCoordinates) => {
      const lat = Number.isFinite(latitude) ? latitude : 0;
      const lng = Number.isFinite(longitude) ? longitude : 0;
      const osmUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`;
      await openExternalUrls([osmUrl]);
    },
    [openExternalUrls]
  );

  /** Яндекс.Карты (https) при наличии EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY, иначе Google Maps. */
  const openListingInExternalMaps = useCallback(
    async (input: ListingExternalMapInput) => {
      await openExternalUrls([getListingExternalMapUrl(input)]);
    },
    [openExternalUrls]
  );

  const resolveAddressByCoordinates = useCallback(
    async ({ latitude, longitude }: OpenStreetMapCoordinates): Promise<string | null> => {
      const lat = Number.isFinite(latitude) ? latitude : 0;
      const lng = Number.isFinite(longitude) ? longitude : 0;
      const parts = await resolveAddressFromLatLng(lat, lng, {
        acceptLanguage: 'ru',
        coordinateFallbackPointLabel: 'Точка',
      });
      if (parts.coordinateOnly) return null;
      return parts.label;
    },
    [],
  );

  return {
    openMapByCoordinates,
    openListingInExternalMaps,
    resolveAddressByCoordinates,
  };
}
