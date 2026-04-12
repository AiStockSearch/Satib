import { createSyncStorage } from '@/core/storage';

import type { UserLocationPreferenceV1 } from './userAdLocationPreference.types';
import { USER_LOCATION_PREFERENCE_SCHEMA_V1 } from './userAdLocationPreference.types';

const storage = createSyncStorage({ id: 'userAdLocationPreference' });

/** Экспорт для тестов — сброс снимка между кейсами. */
export const USER_AD_LOCATION_PREFERENCE_STORAGE_KEY = '@satib/userAdLocationPreference/v1';

function isPreferenceV1(value: unknown): value is UserLocationPreferenceV1 {
  if (!value || typeof value !== 'object') return false;
  const x = value as Partial<UserLocationPreferenceV1>;
  if (x.schemaVersion !== USER_LOCATION_PREFERENCE_SCHEMA_V1) return false;
  const strings = [x.marketAtSave, x.countryId, x.countryLabel, x.regionId, x.regionLabel, x.cityId, x.cityLabel];
  return strings.every((s) => typeof s === 'string' && s.trim().length > 0);
}

export function readUserAdLocationPreference(): UserLocationPreferenceV1 | null {
  const raw = storage.getJson<unknown>(USER_AD_LOCATION_PREFERENCE_STORAGE_KEY);
  return isPreferenceV1(raw) ? raw : null;
}

export function writeUserAdLocationPreference(value: UserLocationPreferenceV1): void {
  storage.setJson(USER_AD_LOCATION_PREFERENCE_STORAGE_KEY, value);
}

export function clearUserAdLocationPreference(): void {
  storage.removeItem(USER_AD_LOCATION_PREFERENCE_STORAGE_KEY);
}
