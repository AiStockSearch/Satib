import { parseOsmAddressParts } from '../normalize/osmPayload';

describe('parseOsmAddressParts', () => {
  it('prefers city then town', () => {
    expect(parseOsmAddressParts({ address: { city: 'A', town: 'B', state: 'S' } })).toEqual({
      cityName: 'A',
      regionName: 'S',
    });
  });
});
