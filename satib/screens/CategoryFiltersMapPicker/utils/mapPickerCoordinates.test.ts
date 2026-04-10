import { parseMapPickerCoordinates } from './mapPickerCoordinates';

describe('parseMapPickerCoordinates', () => {
  it('parses valid numeric coordinates', () => {
    expect(parseMapPickerCoordinates('41.3111', '69.2797')).toEqual({
      ok: true,
      latitude: 41.3111,
      longitude: 69.2797,
    });
  });

  it('returns invalid for non-numeric values', () => {
    expect(parseMapPickerCoordinates('abc', '69.2797')).toEqual({ ok: false });
    expect(parseMapPickerCoordinates('41.3111', 'x')).toEqual({ ok: false });
  });

  it('returns invalid for out-of-range latitude', () => {
    expect(parseMapPickerCoordinates('90.0001', '69.2797')).toEqual({ ok: false });
    expect(parseMapPickerCoordinates('-90.0001', '69.2797')).toEqual({ ok: false });
  });

  it('returns invalid for out-of-range longitude', () => {
    expect(parseMapPickerCoordinates('41.3111', '180.0001')).toEqual({ ok: false });
    expect(parseMapPickerCoordinates('41.3111', '-180.0001')).toEqual({ ok: false });
  });
});
