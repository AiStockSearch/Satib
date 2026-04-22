import {
  fetchOsmForwardGeocodeCandidates,
  type FetchOsmForwardGeocodeOptions,
  type OsmForwardGeocodeHit,
} from './osmForward';
import { resolveYandexGeocodeConfig } from './geocodeProvider';
import { getForwardHistory, setForwardHistory } from './forwardHistoryCache';
import { selectBestForwardHit } from './forwardSelection';
import { fetchYandexForwardGeocodeCandidates } from './yandexGeocode';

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
  const yandex = resolveYandexGeocodeConfig();
  if (yandex.enabled) {
    const yandexHits = await fetchYandexForwardGeocodeCandidates(query, {
      apiKey: yandex.apiKey,
      acceptLanguage: options.acceptLanguage === 'ru' ? 'ru_RU' : 'en_US',
      signal: options.signal,
      correlationId: options.correlationId,
    });
    candidates.push(...yandexHits);
  }
  const osmHits = await fetchOsmForwardGeocodeCandidates(query, options);
  candidates.push(...osmHits);
  const best = selectBestForwardHit(query, candidates);
  if (best) {
    setForwardHistory(query, best, nowMs);
  }
  return best;
}
