import type { CategoryAttrDto, CategoryAttrOptionDto } from '@/api/categories/categoriesApi';
import type { ListingWizardCharacteristicValue } from '@/features/listing-wizard';

export function normalizeCharacteristicsSchema(schema: CategoryAttrDto[] | null): CategoryAttrDto[] {
  const arr = Array.isArray(schema) ? schema : [];
  return arr
    .filter((a) => a && a.hidden !== true && a.deprecated !== true)
    .slice()
    .sort((a, b) => (Number(a.order ?? 0) || 0) - (Number(b.order ?? 0) || 0));
}

export function pickCharacteristicTranslation(map: Record<string, string> | undefined, lang: string): string {
  if (!map) return '';
  return map[lang] ?? map.ru ?? Object.values(map)[0] ?? '';
}

export function getCharacteristicOptions(attr: CategoryAttrDto | null): CategoryAttrOptionDto[] {
  if (!attr) return [];
  if (attr.type === 'select' || attr.type === 'multiselect') {
    const direct = (attr as { options?: unknown }).options;
    if (!Array.isArray(direct)) return [];
    return direct
      .filter((opt): opt is CategoryAttrOptionDto => {
        if (!opt || typeof opt !== 'object') return false;
        const maybe = opt as { value?: unknown; translations?: unknown };
        return typeof maybe.value === 'string';
      })
      .map((opt) => {
        const maybe = opt as { value: string; translations?: unknown };
        return {
          value: maybe.value,
          translations:
            maybe.translations != null && typeof maybe.translations === 'object'
              ? (maybe.translations as Record<string, string>)
              : {},
        };
      });
  }

  // Some backend schemas may include `options` even for numeric/text fields.
  const candidate = (attr as { options?: unknown }).options;
  if (!Array.isArray(candidate)) return [];

  return candidate.filter((opt): opt is CategoryAttrOptionDto => {
    if (!opt || typeof opt !== 'object') return false;
    const maybe = opt as { value?: unknown; translations?: unknown };
    return typeof maybe.value === 'string';
  }).map((opt) => {
    const maybe = opt as { value: string; translations?: unknown };
    return {
      value: maybe.value,
      translations:
        maybe.translations != null && typeof maybe.translations === 'object'
          ? (maybe.translations as Record<string, string>)
          : {},
    };
  });
}

export function hasCharacteristicOptions(attr: CategoryAttrDto | null): boolean {
  return getCharacteristicOptions(attr).length > 0;
}

export function isMissingRequiredCharacteristicValue(
  attr: CategoryAttrDto,
  value: ListingWizardCharacteristicValue | undefined,
): boolean {
  if (!attr.is_required) return false;
  if (attr.type === 'multiselect') return !Array.isArray(value) || value.length === 0;
  if (attr.type === 'bool') return typeof value !== 'boolean';
  return typeof value !== 'string' || value.trim().length === 0;
}

export function resolveCharacteristicValueText(params: {
  attr: CategoryAttrDto;
  value: ListingWizardCharacteristicValue | undefined;
  lang: string;
  yesLabel: string;
  noLabel: string;
}): string {
  const { attr, value, lang, yesLabel, noLabel } = params;

  if (attr.type === 'multiselect') {
    if (!Array.isArray(value) || value.length === 0) return '';
    const opts = getCharacteristicOptions(attr);
    return value
      .map((id) => opts.find((o) => o.value === id))
      .map((o) => (o ? pickCharacteristicTranslation(o.translations, lang) : ''))
      .filter(Boolean)
      .join(', ');
  }

  if (attr.type === 'bool') {
    if (typeof value !== 'boolean') return '';
    return value ? yesLabel : noLabel;
  }

  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';

  const options = getCharacteristicOptions(attr);
  if (options.length > 0) {
    const opt = options.find((o) => o.value === trimmed);
    if (!opt) return trimmed;
    const translated = pickCharacteristicTranslation(opt.translations, lang);
    return translated || opt.value;
  }

  return trimmed;
}
