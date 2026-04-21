import type { CategoryAttrDto } from '@/api/categories/categoriesApi';
import type { ListingCharacteristicModel, ListingImageModel } from '@/components/Organisms/ListingDetailsContent';
import type { ListingWizardDraft, LocalMediaItemId } from '@/features/listing-wizard';
import type { PriceContactsWizardMode } from '../components/PriceContactsWizard/types';
import { formatPriceDisplay } from '@/utils/formatPrice';
import {
  normalizeCharacteristicsSchema,
  pickCharacteristicTranslation,
  resolveCharacteristicValueText,
} from './characteristicPresentation';

export type ListingPreviewDetailsVm = {
  title: string;
  priceText: string;
  description: string;
  locationAddressLine: string;
  hasListingCoordinates: boolean;
  images: ListingImageModel[];
  characteristics: ListingCharacteristicModel[];
};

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
  const normalized = normalizeCharacteristicsSchema(schema);
  if (normalized.length === 0) return [];

  return normalized
    .map((attr) => {
      const raw = draft.characteristics[attr.code];
      const valueText = resolveCharacteristicValueText({ attr, value: raw, lang, yesLabel, noLabel });
      if (!valueText) return null;
      const label = pickCharacteristicTranslation(attr.title, lang) || attr.code;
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

function buildPriceText(params: {
  draft: ListingWizardDraft;
  currencyCode: string;
  negotiableLabel: string;
  exchangeLabel: string;
  freeLabel: string;
  priceFromPrefix: string;
  /** Режим вкладки цены на шаге 5: при «цена» и сумме 0/пусто — «договорная», а не «бесплатно». */
  priceContactsMode?: PriceContactsWizardMode;
}): string {
  const { draft, currencyCode, negotiableLabel, exchangeLabel, freeLabel, priceContactsMode, priceFromPrefix } =
    params;
  if (draft.options.negotiable) return negotiableLabel;
  if (draft.options.exchangePossible) return exchangeLabel;
  const n = parseCompactPriceAmount(draft.priceAmount);
  if (priceContactsMode === 'price' && (n === null || n === 0)) {
    return negotiableLabel;
  }
  if (n == null) return freeLabel;
  if (n > 0) {
    const formatted = formatPriceDisplay({ priceText: String(n), currencyCode });
    const prefix = priceFromPrefix.trim();
    return prefix.length > 0 ? `${prefix} ${formatted}` : formatted;
  }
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
  exchangeLabel: string;
  freeLabel: string;
  priceFromPrefix: string;
  priceContactsMode?: PriceContactsWizardMode;
}): ListingPreviewDetailsVm {
  const {
    draft,
    schema,
    lang,
    yesLabel,
    noLabel,
    currencyCode,
    negotiableLabel,
    exchangeLabel,
    freeLabel,
    priceFromPrefix,
    priceContactsMode,
  } = params;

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
    priceText: buildPriceText({
      draft,
      currencyCode,
      negotiableLabel,
      exchangeLabel,
      freeLabel,
      priceFromPrefix,
      priceContactsMode,
    }),
    description: (draft.description ?? '').trim(),
    locationAddressLine: (draft.location.addressLabel ?? '').trim(),
    hasListingCoordinates,
    images: buildImages(draft),
    characteristics: buildCharacteristics({ draft, schema, lang, yesLabel, noLabel }),
  };
}

