import type { ImageSourcePropType } from 'react-native';

import type { AdListItemDto, PromoteAdServiceCodeDto } from '@/api/ads';
import {
  mapListingCardDisplay,
} from '@/domain/listingDisplay';

import type { HomeAdsMapperCopy, HomeSectionItem } from '../HomeSubcategories.types';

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
  return Number.isFinite(ms) ? ms : null;
}

const PROMOTION_CODE_WHITELIST = [
  'TOP',
  'PRICE_HIGHLIGHT',
  'AD_HIGHLIGHT',
  'URGENT',
  'AUTO_RENEW',
] as const;

const PROMOTION_CODE_WHITELIST_SET = new Set<string>(PROMOTION_CODE_WHITELIST);

function normalizePromotionCode(input: unknown): string | null {
  const normalized = String(input ?? '').trim().toUpperCase();
  return normalized || null;
}

function isPromoteAdServiceCodeDto(code: string): code is PromoteAdServiceCodeDto {
  return PROMOTION_CODE_WHITELIST_SET.has(code);
}

function resolveActivePromotionCodes(ad: AdListItemDto, nowMs: number): string[] {
  const paid = Array.isArray(ad.paidStatus) ? ad.paidStatus : [];
  if (paid.length === 0) return [];

  const activeCodes: string[] = [];
  for (const ps of paid) {
    const code = normalizePromotionCode(ps?.code);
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
  const seen = new Set<string>();
  for (const code of activeCodes) {
    if (seen.has(code)) continue;
    seen.add(code);
    uniqueCodes.push(code);
  }
  return uniqueCodes;
}

function mapPromotionToneKey(
  toneKey: ReturnType<typeof mapListingCardDisplay>['promotion']['toneKey']
): 'active' | 'caution' | 'neutral' {
  return toneKey === 'success' ? 'active' : toneKey;
}

/**
 * Resolves the primary image for a Home ad card.
 *
 * Constraints:
 * - prefers the first `photos[].url` when present
 * - falls back to `previewUrl` when photos are missing
 *
 * Example:
 * ```ts
 * const image = resolveAdImage(ad);
 * ```
 */
export function resolveAdImage(ad: AdListItemDto): ImageSourcePropType | undefined {
  const photoUrl = Array.isArray(ad.photos) ? ad.photos[0]?.url : undefined;
  const remoteUrl = photoUrl ?? ad.previewUrl ?? undefined;
  return remoteUrl ? { uri: remoteUrl } : undefined;
}

function resolveAdImages(ad: AdListItemDto): ImageSourcePropType[] | undefined {
  const photoImages = (Array.isArray(ad.photos) ? ad.photos : [])
    .map((photo) => String(photo?.url ?? '').trim())
    .filter(Boolean)
    .map((uri) => ({ uri }));

  if (photoImages.length > 0) return photoImages;

  const previewUrl = String(ad.previewUrl ?? '').trim();
  if (previewUrl) return [{ uri: previewUrl }];

  return undefined;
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
  const promotionCodes = promotionCodesRaw.filter(isPromoteAdServiceCodeDto);
  const hasCode = (code: string) => {
    const u = code.toUpperCase();
    return promotionCodesRaw.includes(u);
  };
  const hasUrgent = hasCode('URGENT') || Boolean(urgency.isUrgent);
  const hasTop =
    hasCode('TOP') ||
    hasCode('PINNED') ||
    Boolean(ad.isPinned) ||
    Boolean(urgency.isHighlighted);

  const promotionCodesNormalized = promotionCodes.map((code) => code.toLowerCase());

  const priceMode = ad.isFree
    ? 'free'
    : ad.isExchange
      ? 'exchange'
      : ad.isNegotiable
        ? 'negotiable'
        : typeof ad.price === 'number' && Number.isFinite(ad.price) && ad.price >= 0
          ? 'fixed'
          : 'missing';

  const images = resolveAdImages(ad);
  const image = images?.[0];
  console.warn('images', ad);
  const display = mapListingCardDisplay({
    id: String(ad.id ?? `home-ad-${idx}`),
    titleText: ad.title?.trim() ?? '',
    images: images?.map((entry) => String(entry?.uri ?? '').trim()).filter(Boolean),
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
    priceText: display.price.kind === 'missing' ? copy.negotiablePriceLabel : display.price.text,
    currencyCode: ad.currency ?? 'сум',
    image,
    images,
    addressText: display.addressText,
    promotionToneKey: mapPromotionToneKey(display.promotion.toneKey),
    promotionCodes: promotionCodes.length > 0 ? promotionCodes : undefined,
    badge: hasUrgent ? copy.urgentBadge : hasTop ? copy.highlightedBadge : undefined,
  };
  if (opts?.listRowKey) {
    item.listRowKey = opts.listRowKey;
  }
  return item;
}

