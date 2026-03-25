import { getListingExternalMapUrl, hasYandexMapKitConfigured } from './getListingExternalMapUrl';

const ORIGINAL_YANDEX_KEY = process.env.EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY;

describe('getListingExternalMapUrl', () => {
  afterEach(() => {
    if (ORIGINAL_YANDEX_KEY === undefined) {
      delete process.env.EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY;
    } else {
      process.env.EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY = ORIGINAL_YANDEX_KEY;
    }
  });

  it('uses Yandex URL when MapKit key is set', () => {
    process.env.EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY = 'test-key';
    expect(hasYandexMapKitConfigured()).toBe(true);
    const url = getListingExternalMapUrl({
      latitude: 40.7821,
      longitude: 72.3442,
      placeLabel: 'Андижан',
    });
    expect(url).toContain('yandex.ru/maps');
    expect(url).toContain(encodeURIComponent('72.3442,40.7821'));
  });

  it('uses Google URL when MapKit key is missing', () => {
    delete process.env.EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY;
    expect(hasYandexMapKitConfigured()).toBe(false);
    const url = getListingExternalMapUrl({
      latitude: 40.7821,
      longitude: 72.3442,
      placeLabel: 'Андижан, район Бобур',
    });
    expect(url).toContain('google.com/maps');
    expect(decodeURIComponent(url)).toContain('40.7821');
    expect(decodeURIComponent(url)).toContain('72.3442');
    expect(decodeURIComponent(url)).toContain('Бобур');
  });

  it('normalizes non-finite coordinates to 0', () => {
    delete process.env.EXPO_PUBLIC_YANDEX_MAPKIT_API_KEY;
    const url = getListingExternalMapUrl({
      latitude: Number.NaN,
      longitude: Number.NaN,
    });
    expect(decodeURIComponent(url)).toContain('0,0');
  });
});
