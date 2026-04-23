import { fetchForwardGeocodeFirst } from '../resolve/forwardGeocodeFactory';
import { clearForwardHistoryForTests } from '../resolve/forwardHistoryCache';

jest.mock('../resolve/geoBackend', () => ({
  fetchGeoBackendSuggestCandidates: jest.fn(),
  isGeoBackendConfigured: jest.fn(() => false),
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
    const { fetchGeoBackendSuggestCandidates } = jest.requireMock('../resolve/geoBackend');
    const { fetchOsmForwardGeocodeCandidates } = jest.requireMock('../resolve/osmForward');

    fetchGeoBackendSuggestCandidates.mockResolvedValue([
      { latitude: 41, longitude: 69, displayName: 'Cached', houseNumber: '10' },
    ]);
    fetchOsmForwardGeocodeCandidates.mockResolvedValue([]);

    const first = await fetchForwardGeocodeFirst('Ташкент Навои 10', { acceptLanguage: 'ru' });
    const second = await fetchForwardGeocodeFirst('Ташкент Навои 10', { acceptLanguage: 'ru' });

    expect(first?.displayName).toBe('Cached');
    expect(second?.displayName).toBe('Cached');
    expect(fetchGeoBackendSuggestCandidates).toHaveBeenCalledTimes(1);
  });
});
