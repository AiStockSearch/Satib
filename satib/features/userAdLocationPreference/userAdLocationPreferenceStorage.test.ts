import { createSyncStorage } from '@/core/storage';

import {
  clearUserAdLocationPreference,
  readUserAdLocationPreference,
  USER_AD_LOCATION_PREFERENCE_STORAGE_KEY,
  writeUserAdLocationPreference,
} from './userAdLocationPreferenceStorage';
import type { UserLocationPreferenceV1 } from './userAdLocationPreference.types';
import { USER_LOCATION_PREFERENCE_SCHEMA_V1 } from './userAdLocationPreference.types';

describe('userAdLocationPreferenceStorage', () => {
  beforeEach(() => {
    clearUserAdLocationPreference();
  });

  it('round-trips v1 preference', () => {
    const pref: UserLocationPreferenceV1 = {
      schemaVersion: USER_LOCATION_PREFERENCE_SCHEMA_V1,
      marketAtSave: 'uz',
      countryId: 'c1',
      countryLabel: 'C1',
      regionId: 'r1',
      regionLabel: 'R1',
      cityId: 'x1',
      cityLabel: 'Город',
    };
    writeUserAdLocationPreference(pref);
    expect(readUserAdLocationPreference()).toEqual(pref);
  });

  it('returns null for invalid payload', () => {
    const s = createSyncStorage({ id: 'userAdLocationPreference' });
    s.setJson(USER_AD_LOCATION_PREFERENCE_STORAGE_KEY, { schemaVersion: 99 });
    expect(readUserAdLocationPreference()).toBeNull();
  });
});
