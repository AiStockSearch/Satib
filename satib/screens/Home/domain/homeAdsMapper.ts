import type { ImageSourcePropType } from 'react-native';

import type { AdListItemDto } from '@/api/ads';
import { formatPriceCompactAmount } from '@/utils/formatPrice';
import { resolveListingPriceHintFromListDto } from '@/utils/listingPrice';

import type { HomeSectionItem } from '../Home.types';
import type { HomeAdsMapperCopy } from '../hooks/HomeHooks.types';
import { safeText } from './homeText';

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
  return (
    safeText(ad.address) ||
    safeText(ad.addressRaw) ||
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

  const priceHint = resolveListingPriceHintFromListDto(ad, {
    labels: {
      free: copy.freePriceLabel,
      exchange: copy.exchangePriceLabel,
      negotiable: copy.negotiablePriceLabel,
      missing: '',
    },
    formatFixed: (amount) => formatPriceCompactAmount(amount),
  });

  const item: HomeSectionItem = {
    id: String(ad.id ?? `home-ad-${idx}`),
    title: ad.title?.trim() || copy.fallbackTitle,
    subtitle: resolveAdSubtitle(ad),
    priceKind: priceHint.kind === 'unknown' ? undefined : priceHint.kind,
    priceText: priceHint.text || undefined,
    currencyCode: ad.currency ?? 'сум',
    image: resolveAdImage(ad),
    promotionCodes: promotionCodesRaw.length > 0 ? (promotionCodesRaw as any) : undefined,
    badge: hasUrgent ? copy.urgentBadge : hasTop ? copy.highlightedBadge : undefined,
  };
  if (opts?.listRowKey) {
    item.listRowKey = opts.listRowKey;
  }
  return item;
}

