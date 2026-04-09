import type { ImageSourcePropType } from 'react-native';

import type { AdListItemDto } from '@/api/ads';
import { formatPriceCompactAmount } from '@/utils/formatPrice';

import type { HomeSectionItem } from '../Home.types';
import type { HomeAdsMapperCopy } from '../hooks/HomeHooks.types';
import { safeText } from './homeText';

function parseIsoTimestampMs(input: string): number | null {
  const s = String(input ?? '').trim();
  if (!s) return null;
  const ms = Date.parse(s);
  return Number.isFinite(ms) ? ms : null;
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
  return Array.from(new Set(activeCodes));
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

/**
 * Builds a stable subtitle string for an ad card from the best available location field.
 *
 * Example:
 * ```ts
 * const subtitle = resolveAdSubtitle(ad);
 * ```
 */
export function resolveAdSubtitle(ad: AdListItemDto): string {
  return (
    safeText(ad.addressRaw) ||
    safeText(ad.address) ||
    safeText(ad.city_name) ||
    safeText(ad.region_name) ||
    safeText(ad.region) ||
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
  const hasCode = (code: string) => promotionCodesRaw.includes(code);
  const hasUrgent = hasCode('URGENT') || Boolean(urgency.isUrgent);
  const hasTop = hasCode('TOP') || Boolean(urgency.isHighlighted);

  const priceKind: NonNullable<HomeSectionItem['priceKind']> = ad.isFree
    ? 'free'
    : ad.isExchange
      ? 'exchange'
      : ad.isNegotiable
        ? 'negotiable'
        : 'fixed';

  const priceText =
    priceKind === 'fixed'
      ? formatPriceCompactAmount(ad.price)
      : priceKind === 'negotiable'
        ? copy.negotiablePriceLabel
        : priceKind === 'exchange'
          ? copy.exchangePriceLabel
          : copy.freePriceLabel;

  const item: HomeSectionItem = {
    id: String(ad.id ?? `home-ad-${idx}`),
    title: ad.title?.trim() || copy.fallbackTitle,
    subtitle: resolveAdSubtitle(ad),
    priceKind,
    priceText,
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

