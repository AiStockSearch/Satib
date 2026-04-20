import { fetchOsmForwardGeocodeFirst } from '../resolve/osmForward';

describe('fetchOsmForwardGeocodeFirst', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it('returns null for whitespace-only query without calling fetch', async () => {
    const fetchSpy = jest.fn();
    global.fetch = fetchSpy as unknown as typeof fetch;

    await expect(
      fetchOsmForwardGeocodeFirst('   \n  ', { acceptLanguage: 'ru' }),
    ).resolves.toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('parses first hit from nominatim json array', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve([
            {
              lat: '41.311151',
              lon: '69.279737',
              display_name: 'Ташкент, ул. Навои',
            },
          ]),
      }),
    ) as unknown as typeof fetch;

    const hit = await fetchOsmForwardGeocodeFirst('Ташкент Навои', { acceptLanguage: 'ru' });
    expect(hit).toEqual({
      latitude: 41.311151,
      longitude: 69.279737,
      displayName: 'Ташкент, ул. Навои',
    });
  });

  it('returns null when array is empty', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      }),
    ) as unknown as typeof fetch;

    await expect(fetchOsmForwardGeocodeFirst('xyzunknown', { acceptLanguage: 'ru' })).resolves.toBeNull();
  });

  it('maps structured address fields when addressdetails are present', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve([
            {
              lat: '54.73',
              lon: '55.96',
              display_name: 'Россия, Уфа, улица Ленина, 25',
              address: {
                road: 'улица Ленина',
                house_number: '25',
                city: 'Уфа',
                state: 'Республика Башкортостан',
                city_district: 'Советский район',
                postcode: '450000',
              },
            },
          ]),
      }),
    ) as unknown as typeof fetch;

    await expect(fetchOsmForwardGeocodeFirst('Уфа Ленина 25', { acceptLanguage: 'ru' })).resolves.toEqual({
      latitude: 54.73,
      longitude: 55.96,
      displayName: 'Россия, Уфа, улица Ленина, 25',
      street: 'улица Ленина',
      houseNumber: '25',
      cityName: 'Уфа',
      regionName: 'Республика Башкортостан',
      districtName: 'Советский район',
      postalCode: '450000',
    });
  });
});
