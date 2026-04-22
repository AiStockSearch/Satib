import type { CategoryAttrDto } from '@/api/categories/categoriesApi';
import type { DynamicFieldSchema } from '@/screens/CategoryFilters/domain/dynamicAttributesSchema';

import { VEHICLE_MAKE_KEYS, VEHICLE_MODEL_KEYS, VEHICLE_YEAR_KEYS } from './vehicleAttributeKeys';
import type { VehicleResolvedKeys } from './vehicleCascadeState';

function pickFirstKey(keys: readonly string[], available: Set<string>): string | undefined {
  for (const k of keys) {
    if (available.has(k)) return k;
  }
  return undefined;
}

export function resolveVehicleFieldKeysFromDynamicSchema(schema: DynamicFieldSchema[]): VehicleResolvedKeys | null {
  const keySet = new Set(schema.map((f) => f.key));
  const yearKey = pickFirstKey(VEHICLE_YEAR_KEYS, keySet);
  const makeKey = pickFirstKey(VEHICLE_MAKE_KEYS, keySet);
  const modelKey = pickFirstKey(VEHICLE_MODEL_KEYS, keySet);
  if (!yearKey || !makeKey || !modelKey) return null;
  return { yearKey, makeKey, modelKey };
}

export function shouldOfferVehicleCascadeFromDynamicSchema(schema: DynamicFieldSchema[]): boolean {
  return resolveVehicleFieldKeysFromDynamicSchema(schema) != null;
}

export function omitVehicleKeysFromDynamicSchema(
  schema: DynamicFieldSchema[],
  keys: VehicleResolvedKeys,
): DynamicFieldSchema[] {
  const omit = new Set([keys.yearKey, keys.makeKey, keys.modelKey]);
  return schema.filter((f) => !omit.has(f.key));
}

export function resolveVehicleFieldKeysFromCategoryAttrs(attrs: CategoryAttrDto[]): VehicleResolvedKeys | null {
  const codes = new Set(attrs.map((a) => a.code));
  const yearKey = pickFirstKey(VEHICLE_YEAR_KEYS, codes);
  const makeKey = pickFirstKey(VEHICLE_MAKE_KEYS, codes);
  const modelKey = pickFirstKey(VEHICLE_MODEL_KEYS, codes);
  if (!yearKey || !makeKey || !modelKey) return null;
  return { yearKey, makeKey, modelKey };
}

export function shouldOfferVehicleCascadeFromCategoryAttrs(attrs: CategoryAttrDto[]): boolean {
  return resolveVehicleFieldKeysFromCategoryAttrs(attrs) != null;
}

export function omitVehicleCodesFromCategorySchema(
  attrs: CategoryAttrDto[],
  keys: VehicleResolvedKeys,
): CategoryAttrDto[] {
  const omit = new Set([keys.yearKey, keys.makeKey, keys.modelKey]);
  return attrs.filter((a) => !omit.has(a.code));
}
