import type { ImageSourcePropType } from 'react-native';

import type { AdListItemDto } from '@/api/ads';
import { formatPriceAmount } from '@/utils/formatPrice';

import type { HomeSectionItem } from '../Home.types';
import type { HomeAdsMapperCopy } from '../hooks/HomeHooks.types';
import { safeText } from './homeText';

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
  const item: HomeSectionItem = {
    id: String(ad.id ?? `home-ad-${idx}`),
    title: ad.title?.trim() || copy.fallbackTitle,
    subtitle: resolveAdSubtitle(ad),
    priceText: formatPriceAmount(ad.price),
    currencyCode: ad.currency ?? 'сум',
    image: resolveAdImage(ad),
    badge: urgency.isUrgent ? copy.urgentBadge : urgency.isHighlighted ? copy.highlightedBadge : undefined,
  };
  if (opts?.listRowKey) {
    item.listRowKey = opts.listRowKey;
  }
  return item;
}

