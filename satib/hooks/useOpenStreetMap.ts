import { useCallback } from 'react';

import { useExternalBrowserFlow } from '@/hooks/useExternalBrowserFlow';
import type { ListingExternalMapInput } from '@/utils/getListingExternalMapUrl';
import { getListingExternalMapUrl } from '@/utils/getListingExternalMapUrl';

type OpenStreetMapCoordinates = {
  latitude: number;
  longitude: number;
};

function normalizeAddress(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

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
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`;
      try {
        const response = await fetch(url, {
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) return null;
        const data = (await response.json()) as { display_name?: string };
        if (!data.display_name) return null;
        return normalizeAddress(data.display_name);
      } catch {
        return null;
      }
    },
    []
  );

  return {
    openMapByCoordinates,
    openListingInExternalMaps,
    resolveAddressByCoordinates,
  };
}
