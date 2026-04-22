import type { ImageSourcePropType } from 'react-native';

import type { AdListItemDto, PromoteAdServiceCodeDto } from '@/api/ads';
import {
  mapListingCardDisplay,
  type ListingPromotionTone,
} from '@/domain/listingDisplay';

import type { HomeSectionItem } from '../Home.types';
import type { HomeAdsMapperCopy } from '../hooks/HomeHooks.types';
import { safeText } from './homeText';

function readAddressCandidate(ad: AdListItemDto, keys: string[]): string {
  const record = ad as Record<string, unknown>;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === 'string' && value.trim().length > 0) return value.trim();
  }
  const locationRecord =
    typeof record.location === 'object' && record.location != null && !Array.isArray(record.location)
      ? (record.location as Record<string, unknown>)
      : null;
  if (locationRecord) {
    for (const key of keys) {
      const value = locationRecord[key];
      if (typeof value === 'string' && value.trim().length > 0) return value.trim();
    }
  }
  return '';
}

function parseIsoTimestampMs(input: string): number | null {
  const s = String(input ?? '').trim();
  if (!s) return null;
  const ms = Date.parse(s);
  return isFinite(ms) ? ms : null;
}

function resolveActivePromotionCodes(ad: AdListItemDto, nowMs: number): string[] {
  const paid = Array.isArray(ad.paidStatus) ? ad.paidStatus : [];
  if (paid.length === 0) return [];

  const activeCodes: string[] = [];
  for (const ps of paid) {
    const code = String(ps?.code ?? '').trim();
    if (!code) continue;

    const fromMs = parseIsoTimestampMs(String(ps?.activeFrom ?? '')) ?? null;
    const untilMs = parseIsoTimestampMs(String(ps?.activeUntil ?? '')) ?? null;

    // Если бэк не отдаёт границы — считаем "активно", чтобы UI не терял промо.
    const isActiveFrom = fromMs == null ? true : nowMs >= fromMs;
    const isActiveUntil = untilMs == null ? true : nowMs <= untilMs;
    if (isActiveFrom && isActiveUntil) activeCodes.push(code);
  }

  // Убираем дубли, порядок важен для приоритизации в UI.
  const uniqueCodes: string[] = [];
  for (const code of activeCodes) {
    if (uniqueCodes.indexOf(code) === -1) uniqueCodes.push(code);
  }
  return uniqueCodes;
}

/**
 * Resolves the primary image for a Home ad card.
 *
 * Constraints:
 * - prefers all valid `photos[].url` values when present
 * - falls back to `previewUrl` when photos are missing
 *
 * Example:
 * ```ts
 * const image = resolveAdImage(ad);
 * ```
 */
export function resolveAdImage(ad: AdListItemDto): ImageSourcePropType | undefined {
  const photoUrls = Array.isArray(ad.photos)
    ? ad.photos
        .map((photo) => safeText(photo?.url))
        .filter((photoUrl): photoUrl is string => Boolean(photoUrl))
    : [];
  const previewUrl = safeText(ad.previewUrl);
  if (photoUrls.length > 0) {
    return photoUrls.map((uri) => ({ uri }));
  }
  return previewUrl ? { uri: previewUrl } : undefined;
}

function formatListItemCityDistrict(ad: AdListItemDto): string {
  const city = safeText(ad.city_name);
  const dist = safeText(ad.district_name);
  const reg = safeText(ad.region_name);
  if (city && dist) return `${city}, ${dist}`;
  if (reg && city && reg.toLowerCase() !== city.toLowerCase()) return `${reg}, ${city}`;
  if (city) return city;
  if (dist) return dist;
  return '';
}

/**
 * Builds a stable subtitle string for an ad card from the best available location field.
 *
 * Order: нормализованный `address` раньше «сырого» `addressRaw`, затем готовая строка, город/район, регион, категория.
 *
 * Example:
 * ```ts
 * const subtitle = resolveAdSubtitle(ad);
 * ```
 */
export function resolveAdSubtitle(ad: AdListItemDto): string {
  const resolvedAddress = readAddressCandidate(ad, ['address', 'addressRaw', 'address_raw']);
  return (
    resolvedAddress ||
    safeText(ad.location_line) ||
    formatListItemCityDistrict(ad) ||
    safeText(ad.region_name) ||
    safeText(ad.region) ||
    safeText(ad.category) ||
    ''
  );
}

/**
 * Maps `AdListItemDto` into the Home feed item view-model.
 *
 * Constraints:
 * - `id` is always stringified
 * - `badge` depends only on urgency flags (when present)
 * - no i18n / user-facing literals (must come from `copy`)
 *
 * Example:
 * ```ts
 * const item = mapAdToHomeItem(ad, 0, copy, { listRowKey: 'home-feed-0' });
 * ```
 */
export function mapAdToHomeItem(
  ad: AdListItemDto,
  idx: number,
  copy: HomeAdsMapperCopy,
  opts?: { listRowKey?: string }
): HomeSectionItem {
  const urgency = ad as AdListItemDto & { isUrgent?: boolean; isHighlighted?: boolean };
  const promotionCodesRaw = resolveActivePromotionCodes(ad, Date.now());
  const promotionCodesNormalized = promotionCodesRaw.map((code) => code.trim().toLowerCase());
  const hasCode = (code: string) => {
    const u = code.toUpperCase();
    return promotionCodesRaw.some((c) => String(c).trim().toUpperCase() === u);
  };
  const hasUrgent = hasCode('URGENT') || Boolean(urgency.isUrgent);
  const hasTop =
    hasCode('TOP') ||
    hasCode('PINNED') ||
    Boolean(ad.isPinned) ||
    Boolean(urgency.isHighlighted);

  const priceMode = ad.isFree
    ? 'free'
    : ad.isExchange
      ? 'exchange'
      : ad.isNegotiable
        ? 'negotiable'
        : typeof ad.price === 'number' && Number.isFinite(ad.price) && ad.price >= 0
          ? 'fixed'
          : 'missing';

  const display = mapListingCardDisplay({
    id: String(ad.id ?? `home-ad-${idx}`),
    titleText: ad.title?.trim() ?? '',
    images: Array.isArray(ad.photos)
      ? ad.photos
          .map((photo) => String(photo?.url ?? '').trim())
          .filter((photoUrl): photoUrl is string => Boolean(photoUrl))
      : undefined,
    addressInput: {
      addressRaw: readAddressCandidate(ad, ['addressRaw', 'address_raw']),
      address: readAddressCandidate(ad, ['address']),
      locationLine: ad.location_line,
      city: ad.city_name,
      region: ad.region_name ?? ad.region,
    },
    priceInput: {
      mode: priceMode,
      amount: ad.price ?? undefined,
      currency: ad.currency ?? undefined,
      paidStatusCodes: promotionCodesNormalized,
    },
    promotionInput: {
      promotedNow: ad.status === 'ADVERTISED',
      paidStatusCodes: promotionCodesNormalized,
    },
    fallbackTitle: copy.fallbackTitle,
  });

  const item: HomeSectionItem = {
    id: String(ad.id ?? `home-ad-${idx}`),
    title: display.titleText,
    subtitle: display.addressText,
    priceKind: display.price.kind === 'missing' ? 'negotiable' : display.price.kind,
    // Если цена отсутствует, UI должен показывать "Договорная".
    priceText: display.price.kind === 'missing' ? copy.negotiablePriceLabel : display.price.text,
    currencyCode: ad.currency ?? 'сум',
    image: resolveAdImage(ad),
    promotionCodes:
      promotionCodesRaw.length > 0 ? (promotionCodesRaw as PromoteAdServiceCodeDto[]) : undefined,
    badge: hasUrgent ? copy.urgentBadge : hasTop ? copy.highlightedBadge : undefined,
  };
  const enrichedItem = item as HomeSectionItem & {
    addressText?: string;
    promotionToneKey?: ListingPromotionTone['toneKey'];
  };
  enrichedItem.addressText = display.addressText;
  enrichedItem.promotionToneKey = display.promotion.toneKey;
  if (opts?.listRowKey) {
    enrichedItem.listRowKey = opts.listRowKey;
  }
  return enrichedItem;
}

