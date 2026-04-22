import { createLocationPolicy } from '@/screens/CreateListing/domain/policies';

describe('LocationPolicy', () => {
  it('returns invalid when location coordinates and address are missing', () => {
    const policy = createLocationPolicy();

    const result = policy.validateLocation({
      draft: {
        location: {
          latitude: null,
          longitude: null,
          addressLabel: '',
        },
      },
    });

    expect(result.isValid).toBe(false);
    if (!result.isValid) {
      expect(result.errorKey).toBe('missing_location');
    }
  });

  it('returns valid when coordinates exist even if address is empty', () => {
    const policy = createLocationPolicy();

    const result = policy.validateLocation({
      draft: {
        location: {
          latitude: 55.75,
          longitude: 37.61,
          addressLabel: '',
        },
      },
    });

    expect(result).toEqual({ isValid: true });
  });

  it('prefers resolved location ids over draft ids when building location fields', () => {
    const policy = createLocationPolicy();

    const result = policy.buildLocationFields({
      draft: {
        location: {
          latitude: 1,
          longitude: 2,
          addressLabel: ' Test address ',
          regionId: 10,
          districtId: 20,
        },
      },
      resolvedLocation: {
        regionId: 30,
        districtId: 40,
      },
    });

    expect(result).toEqual({
      latitude: 1,
      longitude: 2,
      address: 'Test address',
      regionId: 30,
      districtId: 40,
      regionResolveSource: 'resolvedLocation',
    });
  });

  it('falls back to draft location ids when resolved location is not provided', () => {
    const policy = createLocationPolicy();

    const result = policy.buildLocationFields({
      draft: {
        location: {
          latitude: 11,
          longitude: 22,
          addressLabel: 'Address',
          regionId: 55,
          districtId: 66,
        },
      },
    });

    expect(result.regionId).toBe(55);
    expect(result.districtId).toBe(66);
    expect(result.regionResolveSource).toBe('draft');
  });
});
