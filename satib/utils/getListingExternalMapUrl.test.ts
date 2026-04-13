import { getListingExternalMapUrl } from './getListingExternalMapUrl';

describe('getListingExternalMapUrl', () => {
  it('uses Google URL', () => {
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
    const url = getListingExternalMapUrl({
      latitude: Number.NaN,
      longitude: Number.NaN,
    });
    expect(decodeURIComponent(url)).toContain('0,0');
  });
});
