import type { CategoryAttrDto } from '@/api/categories/categoriesApi';

import type { ListingWizardCharacteristicValue } from '../../model/listingWizardState';

export function isListingWizardStep2Valid(params: {
  schema: CategoryAttrDto[] | null | undefined;
  characteristics: Record<string, ListingWizardCharacteristicValue>;
}): boolean {
  const schema = Array.isArray(params.schema) ? params.schema : [];
  if (schema.length === 0) return true;

  for (const attr of schema) {
    if (!attr || attr.hidden === true || attr.deprecated === true) continue;
    if (attr.is_required !== true) continue;
    const v = params.characteristics[attr.code];

    if (attr.type === 'multiselect') {
      if (!Array.isArray(v) || v.length === 0) return false;
      continue;
    }

    if (attr.type === 'bool') {
      if (typeof v !== 'boolean') return false;
      continue;
    }

    if (typeof v !== 'string' || v.trim().length === 0) return false;

    if (attr.type === 'text') {
      const len = v.trim().length;
      if (typeof attr.min_length === 'number' && Number.isFinite(attr.min_length) && len < attr.min_length) return false;
      if (typeof attr.max_length === 'number' && Number.isFinite(attr.max_length) && len > attr.max_length) return false;
    }

    if (attr.type === 'integer' || attr.type === 'decimal') {
      if (!Number.isFinite(Number(v))) return false;
    }
  }

  return true;
}

