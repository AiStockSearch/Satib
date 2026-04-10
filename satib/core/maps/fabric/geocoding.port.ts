import type { MapReverseGeocodeResult, MapGeocodeCandidate } from './geocoding.types';
import type { MapLatLngBounds } from './types';

export type MapGeocodeSearchScope = 'city' | 'address';

export type MapGeocodeSearchOptions = {
  limit?: number;
  scope?: MapGeocodeSearchScope;
  nearBounds?: MapLatLngBounds;
};

export interface MapGeocodePort {
  searchByText(query: string, options?: MapGeocodeSearchOptions): Promise<ReadonlyArray<MapGeocodeCandidate>>;
  reverseByCoordinate(latitude: number, longitude: number): Promise<MapReverseGeocodeResult | null>;
}

export function normalizeMapSearchQuery(query: string): string {
  return query.trim().replace(/\s+/g, ' ').toLowerCase();
}
