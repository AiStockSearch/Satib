import type { MapGeocodeCandidate, MapReverseGeocodeResult } from './geocoding.types';
import type { ClusterableListingPin } from './pins';
import type { MapLatLng } from './types';

export type MapPinFlowMode = 'search-by-address' | 'pick-by-pin' | 'my-location';
export type MapPinSearchStage = 'idle' | 'city-resolved' | 'address-resolved';

export type MapPinFlowModeEvent =
  | 'MODE_CHANGED'
  | 'SEARCH_QUERY_CHANGED'
  | 'SEARCH_SUBMITTED'
  | 'MY_LOCATION_REQUESTED'
  | 'MY_LOCATION_RESOLVED'
  | 'PIN_UPDATED';

export type MapPinFlowResult = {
  coordinate: MapLatLng;
  addressLabel: string;
};

export type MapPinFlowSearchState = {
  searchStage: MapPinSearchStage;
  resolvedPinLabel: string;
};

export type MapTopBarSubmitCheckpoint = {
  stage: MapPinSearchStage;
  normalizedQuery: string;
};

export type MapMarkerCardItemVm = {
  id: string;
  mediaUrls: ReadonlyArray<string>;
  priceLabel: string;
  title: string;
  metaLine: string;
  locationLine: string;
  isFavorite: boolean;
};

export type MapMarkerCardStackVm = {
  markerId: string | null;
  items: ReadonlyArray<MapMarkerCardItemVm>;
  activeIndex: number;
  isVisible: boolean;
};

export type MapMarkerCardMachineEvent =
  | { type: 'MARKER_PRESSED'; markerId: string }
  | { type: 'MAP_PRESSED' }
  | { type: 'CARD_INDEX_CHANGED'; index: number };

export type MapRecommendationPinSource = {
  id: string;
  latitude: number | string | null | undefined;
  longitude: number | string | null | undefined;
  priceLabel: string;
  currencySymbol?: string;
};

export type MapRecommendationPinDropReason =
  | 'missing-coordinate'
  | 'invalid-coordinate'
  | 'out-of-bounds';

export type MapRecommendationPinDataset = {
  pins: ReadonlyArray<ClusterableListingPin>;
  byPinId: Record<string, ReadonlyArray<string>>;
  dropped: ReadonlyArray<{ listingId: string; reason: MapRecommendationPinDropReason }>;
};

export function createInitialMarkerCardStackVm(): MapMarkerCardStackVm {
  return {
    markerId: null,
    items: [],
    activeIndex: 0,
    isVisible: false,
  };
}

export function reduceMarkerCardStackVm(
  state: MapMarkerCardStackVm,
  event: MapMarkerCardMachineEvent
): MapMarkerCardStackVm {
  if (event.type === 'MAP_PRESSED') {
    if (!state.isVisible) {
      return state;
    }
    return { ...state, isVisible: false };
  }

  if (event.type === 'MARKER_PRESSED') {
    if (state.markerId === event.markerId) {
      return { ...state, isVisible: !state.isVisible };
    }
    return {
      ...state,
      markerId: event.markerId,
      activeIndex: 0,
      isVisible: true,
    };
  }

  const maxIndex = state.items.length > 0 ? state.items.length - 1 : 0;
  const nextIndex = Math.min(Math.max(event.index, 0), maxIndex);
  if (nextIndex === state.activeIndex) {
    return state;
  }
  return {
    ...state,
    activeIndex: nextIndex,
  };
}

type MarkerCardFactoryInput = {
  id: string;
  title: string;
  priceLabel: string;
  mediaUrls?: ReadonlyArray<string>;
  address?: string;
  city?: string;
  district?: string;
  details?: string;
  isFavorite?: boolean;
};

type BuildMarkerCardStackVmParams = {
  markerId: string | null;
  sourceItems: ReadonlyArray<MarkerCardFactoryInput>;
  previous?: MapMarkerCardStackVm | null;
};

export function buildMarkerCardStackVm({
  markerId,
  sourceItems,
  previous,
}: BuildMarkerCardStackVmParams): MapMarkerCardStackVm {
  const items: ReadonlyArray<MapMarkerCardItemVm> = sourceItems.map((item) => ({
    id: item.id,
    mediaUrls: item.mediaUrls ?? [],
    priceLabel: item.priceLabel,
    title: item.title,
    metaLine: item.details ?? '',
    locationLine:
      [item.address?.trim(), item.district?.trim(), item.city?.trim()].filter(Boolean).join(', ') || '',
    isFavorite: item.isFavorite === true,
  }));
  const maxIndex = items.length > 0 ? items.length - 1 : 0;
  const prevIndex = previous?.activeIndex ?? 0;
  const activeIndex = Math.min(Math.max(prevIndex, 0), maxIndex);
  return {
    markerId,
    items,
    activeIndex,
    isVisible: previous?.isVisible ?? false,
  };
}

function parseCoordinateValue(
  value: number | string | null | undefined
): { ok: true; value: number } | { ok: false; reason: 'missing-coordinate' | 'invalid-coordinate' } {
  if (value == null) {
    return { ok: false, reason: 'missing-coordinate' };
  }
  if (typeof value === 'string' && value.trim().length === 0) {
    return { ok: false, reason: 'missing-coordinate' };
  }
  const parsed = typeof value === 'number' ? value : Number.parseFloat(value);
  if (!Number.isFinite(parsed)) {
    return { ok: false, reason: 'invalid-coordinate' };
  }
  return { ok: true, value: parsed };
}

function buildDeterministicPinId(latitude: number, longitude: number): string {
  return `pin:${latitude.toFixed(6)}:${longitude.toFixed(6)}`;
}

export function buildRecommendationPinDataset(
  sources: ReadonlyArray<MapRecommendationPinSource>
): MapRecommendationPinDataset {
  const dropped: Array<{ listingId: string; reason: MapRecommendationPinDropReason }> = [];
  const groupedByPinId = new Map<
    string,
    { latitude: number; longitude: number; priceLabel: string; currencySymbol?: string; listingIds: string[] }
  >();

  for (const source of sources) {
    const lat = parseCoordinateValue(source.latitude);
    const lng = parseCoordinateValue(source.longitude);
    if (!lat.ok || !lng.ok) {
      dropped.push({
        listingId: source.id,
        reason: !lat.ok ? lat.reason : lng.reason,
      });
      continue;
    }
    if (lat.value < -90 || lat.value > 90 || lng.value < -180 || lng.value > 180) {
      dropped.push({ listingId: source.id, reason: 'out-of-bounds' });
      continue;
    }

    const pinId = buildDeterministicPinId(lat.value, lng.value);
    const existing = groupedByPinId.get(pinId);
    if (existing) {
      existing.listingIds.push(source.id);
      continue;
    }
    groupedByPinId.set(pinId, {
      latitude: lat.value,
      longitude: lng.value,
      priceLabel: source.priceLabel,
      currencySymbol: source.currencySymbol,
      listingIds: [source.id],
    });
  }

  const pins: ClusterableListingPin[] = [];
  const byPinId: Record<string, ReadonlyArray<string>> = {};
  for (const [pinId, group] of groupedByPinId.entries()) {
    pins.push({
      id: pinId,
      latitude: group.latitude,
      longitude: group.longitude,
      priceLabel: group.priceLabel,
      currencySymbol: group.currencySymbol,
    });
    byPinId[pinId] = group.listingIds;
  }

  return {
    pins,
    byPinId,
    dropped,
  };
}

type ResolveTopBarInputValueParams = {
  mode: MapPinFlowMode;
  searchQuery: string;
  resolvedAddress: string;
  coordinate: MapLatLng;
  fallbackPrefix?: string;
};

export function resolveMapTopBarInputValue({
  mode,
  searchQuery,
  resolvedAddress,
  coordinate,
  fallbackPrefix = 'Точка',
}: ResolveTopBarInputValueParams): string {
  const normalizedQuery = searchQuery.trim();
  if (mode === 'search-by-address' && normalizedQuery.length > 0) {
    return normalizedQuery;
  }
  const normalizedAddress = resolvedAddress.trim();
  if (normalizedAddress.length > 0) {
    return normalizedAddress;
  }
  return `${fallbackPrefix}: ${coordinate.latitude.toFixed(6)}, ${coordinate.longitude.toFixed(6)}`;
}

export function applySearchCandidate(candidate: MapGeocodeCandidate): MapPinFlowResult {
  return {
    coordinate: { latitude: candidate.latitude, longitude: candidate.longitude },
    addressLabel: candidate.title,
  };
}

export function applyMapTapCoordinate(
  coordinate: MapLatLng,
  reverse: MapReverseGeocodeResult | null
): MapPinFlowResult {
  const fallback = `Точка: ${coordinate.latitude.toFixed(6)}, ${coordinate.longitude.toFixed(6)}`;
  return {
    coordinate,
    addressLabel: reverse?.addressLabel?.trim() || fallback,
  };
}

export function applyMyLocationCoordinate(
  coordinate: MapLatLng,
  reverse: MapReverseGeocodeResult | null
): MapPinFlowResult {
  return {
    coordinate,
    addressLabel: reverse?.addressLabel?.trim() || 'Моё местоположение',
  };
}

export function shouldSkipMapTopBarSubmit(
  previous: MapTopBarSubmitCheckpoint | null,
  next: MapTopBarSubmitCheckpoint
): boolean {
  return previous?.stage === next.stage && previous.normalizedQuery === next.normalizedQuery;
}

function normalizeCandidateTitleForCompare(title: string): string {
  return title.trim().toLowerCase().replace(/\s+/g, ' ');
}

type ResolveDeterministicCandidateParams = {
  candidates: ReadonlyArray<MapGeocodeCandidate>;
  normalizedQuery: string;
};

export function resolveDeterministicGeocodeCandidate({
  candidates,
  normalizedQuery,
}: ResolveDeterministicCandidateParams): MapGeocodeCandidate | null {
  if (candidates.length === 0) {
    return null;
  }
  const withRank = candidates
    .map((candidate) => {
      const normalizedTitle = normalizeCandidateTitleForCompare(candidate.title);
      const exact = normalizedTitle === normalizedQuery;
      const startsWith = normalizedTitle.startsWith(normalizedQuery);
      const includes = normalizedTitle.includes(normalizedQuery);
      const relevanceRank = exact ? 0 : startsWith ? 1 : includes ? 2 : 3;
      return { candidate, relevanceRank, normalizedTitle };
    })
    .sort((a, b) => {
      if (a.relevanceRank !== b.relevanceRank) {
        return a.relevanceRank - b.relevanceRank;
      }
      if (a.normalizedTitle !== b.normalizedTitle) {
        return a.normalizedTitle.localeCompare(b.normalizedTitle);
      }
      if (a.candidate.latitude !== b.candidate.latitude) {
        return a.candidate.latitude - b.candidate.latitude;
      }
      if (a.candidate.longitude !== b.candidate.longitude) {
        return a.candidate.longitude - b.candidate.longitude;
      }
      return a.candidate.id.localeCompare(b.candidate.id);
    });
  return withRank[0]?.candidate ?? null;
}
