import type { CategoryAttrDto, CategoryAttrOptionDto } from '@/api/categories/categoriesApi';
import type { ListingCharacteristicModel, ListingImageModel } from '@/components/Organisms/ListingDetailsContent';
import type { ListingWizardCharacteristicValue, ListingWizardDraft, LocalMediaItemId } from '@/features/listing-wizard';
import { formatPriceDisplay } from '@/utils/formatPrice';

export type ListingPreviewDetailsVm = {
  title: string;
  priceText: string;
  description: string;
  locationAddressLine: string;
  hasListingCoordinates: boolean;
  images: ListingImageModel[];
  characteristics: ListingCharacteristicModel[];
};

function normalizeSchema(schema: CategoryAttrDto[] | null): CategoryAttrDto[] {
  const arr = Array.isArray(schema) ? schema : [];
  return arr
    .filter((a) => a && a.hidden !== true && a.deprecated !== true)
    .slice()
    .sort((a, b) => (Number(a.order ?? 0) || 0) - (Number(b.order ?? 0) || 0));
}

function pickTranslation(map: Record<string, string> | undefined, lang: string): string {
  if (!map) return '';
  return map[lang] ?? map.ru ?? Object.values(map)[0] ?? '';
}

function resolveValueText(params: {
  attr: CategoryAttrDto;
  value: ListingWizardCharacteristicValue | undefined;
  lang: string;
  yesLabel: string;
  noLabel: string;
}): string {
  const { attr, value, lang, yesLabel, noLabel } = params;

  if (attr.type === 'multiselect') {
    if (!Array.isArray(value) || value.length === 0) return '';
    const opts = attr.options ?? [];
    return value
      .map((id) => opts.find((o) => o.value === id))
      .map((o) => (o ? pickTranslation(o.translations, lang) : ''))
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

  if (attr.type === 'select') {
    const opt = (attr.options ?? []).find((o: CategoryAttrOptionDto) => o.value === trimmed);
    return opt ? pickTranslation(opt.translations, lang) : trimmed;
  }

  return trimmed;
}

function buildImages(draft: ListingWizardDraft): ListingImageModel[] {
  const ids: LocalMediaItemId[] = [...draft.photoIds, ...draft.videoIds];
  return ids
    .map((id) => draft.mediaById[id])
    .filter((x) => Boolean(x && typeof x.localUri === 'string' && x.localUri.trim().length > 0))
    .map((x) => ({ id: x.id, source: { uri: x.localUri } }));
}

function buildCharacteristics(params: {
  draft: ListingWizardDraft;
  schema: CategoryAttrDto[] | null;
  lang: string;
  yesLabel: string;
  noLabel: string;
}): ListingCharacteristicModel[] {
  const { draft, schema, lang, yesLabel, noLabel } = params;
  const normalized = normalizeSchema(schema);
  if (normalized.length === 0) return [];

  return normalized
    .map((attr) => {
      const raw = draft.characteristics[attr.code];
      const valueText = resolveValueText({ attr, value: raw, lang, yesLabel, noLabel });
      if (!valueText) return null;
      const label = pickTranslation(attr.title, lang) || attr.code;
      return { id: attr.code, label, value: valueText };
    })
    .filter((x): x is ListingCharacteristicModel => Boolean(x));
}

function parseCompactPriceAmount(raw: string): number | null {
  const t = String(raw ?? '').trim().replace(/[\s\u00a0\u202f]/g, '');
  if (!t) return null;
  const n = Number(t.replace(/,/g, '.'));
  return Number.isFinite(n) ? n : null;
}

function buildPriceText(params: { draft: ListingWizardDraft; currencyCode: string; negotiableLabel: string }): string {
  const { draft, currencyCode, negotiableLabel } = params;
  if (draft.options.negotiable) return negotiableLabel;
  const n = parseCompactPriceAmount(draft.priceAmount);
  if (n == null) return '';
  return formatPriceDisplay({ priceText: String(n), currencyCode });
}

export function draftToPreviewDetailsVm(params: {
  draft: ListingWizardDraft;
  schema: CategoryAttrDto[] | null;
  lang: string;
  yesLabel: string;
  noLabel: string;
  currencyCode: string;
  negotiableLabel: string;
}): ListingPreviewDetailsVm {
  const { draft, schema, lang, yesLabel, noLabel, currencyCode, negotiableLabel } = params;

  const lat = draft.location.latitude;
  const lng = draft.location.longitude;
  const hasListingCoordinates =
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    !(lat === 0 && lng === 0);

  return {
    title: (draft.title ?? '').trim(),
    priceText: buildPriceText({ draft, currencyCode, negotiableLabel }),
    description: (draft.description ?? '').trim(),
    locationAddressLine: (draft.location.addressLabel ?? '').trim(),
    hasListingCoordinates,
    images: buildImages(draft),
    characteristics: buildCharacteristics({ draft, schema, lang, yesLabel, noLabel }),
  };
}

