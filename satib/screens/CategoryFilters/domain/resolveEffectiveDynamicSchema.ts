import type { DynamicFieldSchema } from './dynamicAttributesSchema';
import type { CategoryAttrDto } from '@/api/categories/categoriesApi';

const FALLBACK_BY_CATEGORY: Record<string, DynamicFieldSchema[]> = {
  'real-estate': [
    {
      key: 'rooms',
      type: 'select',
      label: 'Комнат',
      options: [
        { id: '1', label: '1' },
        { id: '2', label: '2' },
      ],
    },
  ],
  electronics: [
    { key: 'brand', type: 'select', label: 'Марка', options: [] },
    { key: 'model', type: 'text', label: 'Модель' },
  ],
};

type ResolveEffectiveDynamicSchemaInput = {
  leafCategoryId: string;
  categoryPathTitles?: string[];
  categoryLegacyDisplay?: string;
  backendFields: DynamicFieldSchema[];
};

function normalizeCategoryText(value: string): string {
  return value.trim().toLowerCase();
}

function resolveFallbackCategoryKey(input: ResolveEffectiveDynamicSchemaInput): string | null {
  const byId = normalizeCategoryText(input.leafCategoryId);
  if (byId in FALLBACK_BY_CATEGORY) return byId;

  const titles = [
    ...(input.categoryPathTitles ?? []).map(normalizeCategoryText),
    normalizeCategoryText(input.categoryLegacyDisplay ?? ''),
  ].filter((x) => x.length > 0);

  if (titles.some((title) => title.includes('недвиж'))) return 'real-estate';
  if (titles.some((title) => title.includes('электрон'))) return 'electronics';

  return null;
}

export function resolveEffectiveDynamicSchema(
  input: ResolveEffectiveDynamicSchemaInput,
): DynamicFieldSchema[] {
  if (input.backendFields.length > 0) {
    return input.backendFields;
  }

  const fallbackKey = resolveFallbackCategoryKey(input);
  if (!fallbackKey) return [];
  return FALLBACK_BY_CATEGORY[fallbackKey] ?? [];
}

function pickAttrTitle(attr: CategoryAttrDto, locale: string): string {
  const localized = attr.title?.[locale];
  if (localized && localized.trim().length > 0) return localized.trim();
  const ru = attr.title?.ru;
  if (ru && ru.trim().length > 0) return ru.trim();
  return attr.code;
}

function pickOptionLabel(
  option: { value: string; translations: Record<string, string> },
  locale: string,
): string {
  const localized = option.translations?.[locale];
  if (localized && localized.trim().length > 0) return localized.trim();
  const ru = option.translations?.ru;
  if (ru && ru.trim().length > 0) return ru.trim();
  return option.value;
}

export function mapCategorySchemaToDynamicFields(
  schema: CategoryAttrDto[] | undefined,
  locale: string,
): DynamicFieldSchema[] {
  if (!Array.isArray(schema) || schema.length === 0) return [];

  return schema
    .filter((attr) => !attr.hidden && !attr.deprecated)
    .map((attr) => {
      const label = pickAttrTitle(attr, locale);
      if (attr.type === 'select') {
        return {
          key: attr.code,
          type: 'select' as const,
          label,
          options: attr.options.map((o) => ({ id: o.value, label: pickOptionLabel(o, locale) })),
        };
      }
      if (attr.type === 'multiselect') {
        return {
          key: attr.code,
          type: 'multi-select' as const,
          label,
          options: attr.options.map((o) => ({ id: o.value, label: pickOptionLabel(o, locale) })),
        };
      }
      if (attr.type === 'bool') {
        return {
          key: attr.code,
          type: 'select' as const,
          label,
          options: [
            { id: 'true', label: 'Да' },
            { id: 'false', label: 'Нет' },
          ],
        };
      }
      return {
        key: attr.code,
        type: 'text' as const,
        label,
      };
    });
}
