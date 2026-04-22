import { fetchForwardGeocodeFirst } from '../resolve/forwardGeocodeFactory';
import { clearForwardHistoryForTests } from '../resolve/forwardHistoryCache';

jest.mock('../resolve/geocodeProvider', () => ({
  resolveYandexGeocodeConfig: jest.fn(() => ({ enabled: true, apiKey: 'k' })),
}));

jest.mock('../resolve/yandexGeocode', () => ({
  fetchYandexForwardGeocodeCandidates: jest.fn(),
}));

jest.mock('../resolve/osmForward', () => ({
  fetchOsmForwardGeocodeCandidates: jest.fn(),
}));

describe('fetchForwardGeocodeFirst', () => {
  beforeEach(() => {
    clearForwardHistoryForTests();
    jest.clearAllMocks();
  });

  it('uses cached history for repeated query', async () => {
    const { fetchYandexForwardGeocodeCandidates } = jest.requireMock('../resolve/yandexGeocode');
    const { fetchOsmForwardGeocodeCandidates } = jest.requireMock('../resolve/osmForward');

    fetchYandexForwardGeocodeCandidates.mockResolvedValue([
      { latitude: 41, longitude: 69, displayName: 'Cached', houseNumber: '10' },
    ]);
    fetchOsmForwardGeocodeCandidates.mockResolvedValue([]);

    const first = await fetchForwardGeocodeFirst('Ташкент Навои 10', { acceptLanguage: 'ru' });
    const second = await fetchForwardGeocodeFirst('Ташкент Навои 10', { acceptLanguage: 'ru' });

    expect(first?.displayName).toBe('Cached');
    expect(second?.displayName).toBe('Cached');
    expect(fetchYandexForwardGeocodeCandidates).toHaveBeenCalledTimes(1);
  });
});
