import { logGeoProviderFallback } from '../logging';
import {
  type FetchOsmForwardGeocodeOptions,
  fetchOsmForwardGeocodeCandidates,
  type OsmForwardGeocodeHit,
} from './osmForward';
import { fetchGeoBackendSuggestCandidates, isGeoBackendConfigured } from './geoBackend';
import { getForwardHistory, setForwardHistory } from './forwardHistoryCache';
import { selectBestForwardHit } from './forwardSelection';

export async function fetchForwardGeocodeFirst(
  query: string,
  options: FetchOsmForwardGeocodeOptions,
): Promise<OsmForwardGeocodeHit | null> {
  const nowMs = Date.now();
  const cached = getForwardHistory(query, nowMs);
  if (cached) {
    return cached;
  }
  const candidates: OsmForwardGeocodeHit[] = [];
  const backendHits = await fetchGeoBackendSuggestCandidates(query, options);
  candidates.push(...backendHits);
  const osmHits = await fetchOsmForwardGeocodeCandidates(query, options);
  candidates.push(...osmHits);
  if (isGeoBackendConfigured() && backendHits.length === 0 && osmHits.length > 0) {
    logGeoProviderFallback({
      stage: 'forward',
      reason: 'backend_empty_candidates',
      correlationId: options.correlationId,
      resolvedProvider: 'osm',
    });
  }
  const best = selectBestForwardHit(query, candidates);
  if (best) {
    setForwardHistory(query, best, nowMs);
  }
  return best;
}
