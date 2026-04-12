import { mergeSearchAdsFilterParamsWithUserLocationPreference } from './userAdLocationPreferenceToSearchFilter';
import type { UserLocationPreferenceV1 } from './userAdLocationPreference.types';
import { USER_LOCATION_PREFERENCE_SCHEMA_V1 } from './userAdLocationPreference.types';

describe('mergeSearchAdsFilterParamsWithUserLocationPreference', () => {
  const pref: UserLocationPreferenceV1 = {
    schemaVersion: USER_LOCATION_PREFERENCE_SCHEMA_V1,
    marketAtSave: 'uz',
    countryId: 'country-uz',
    countryLabel: 'Узбекистан',
    regionId: 'reg-uz-tas',
    regionLabel: 'Ташкентская область',
    cityId: 'city-uz-tas',
    cityLabel: 'Ташкент',
  };

  it('sets location from city label and overrides base location', () => {
    const out = mergeSearchAdsFilterParamsWithUserLocationPreference({ location: 'Самарканд' }, pref);
    expect(out.location).toBe('Ташкент');
  });

  it('returns base when pref is null', () => {
    const base = { minPrice: 1 };
    expect(mergeSearchAdsFilterParamsWithUserLocationPreference(base, null)).toEqual(base);
  });
});
