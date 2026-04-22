import { fetchOsmForwardGeocodeFirst, type FetchOsmForwardGeocodeOptions, type OsmForwardGeocodeHit } from './osmForward';
import { resolveYandexGeocodeConfig } from './geocodeProvider';
import { fetchYandexForwardGeocodeFirst } from './yandexGeocode';

export async function fetchForwardGeocodeFirst(
  query: string,
  options: FetchOsmForwardGeocodeOptions,
): Promise<OsmForwardGeocodeHit | null> {
  const yandex = resolveYandexGeocodeConfig();
  if (yandex.enabled) {
    const yandexHit = await fetchYandexForwardGeocodeFirst(query, {
      apiKey: yandex.apiKey,
      acceptLanguage: options.acceptLanguage === 'ru' ? 'ru_RU' : 'en_US',
      signal: options.signal,
      correlationId: options.correlationId,
    });
    if (yandexHit) {
      return yandexHit;
    }
  }
  return fetchOsmForwardGeocodeFirst(query, options);
}
