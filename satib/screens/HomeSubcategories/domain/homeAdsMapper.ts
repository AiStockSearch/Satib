import type { ImageSourcePropType } from 'react-native';

import type { AdListItemDto, PromoteAdServiceCodeDto } from '@/api/ads';
import { buildListingAddressDisplay, buildListingPromotionTone } from '@/domain/listingDisplay';
import { formatPriceCompactAmount } from '@/utils/formatPrice';
import { resolveListingPriceHintFromListDto } from '@/utils/listingPrice';

import type { HomeAdsMapperCopy, HomeSectionItem } from '../HomeSubcategories.types';
import { resolveAdSubtitle } from '@/screens/Home/domain/homeAdsMapper';

function parseIsoTimestampMs(input: string): number | null {
  const s = String(input ?? '').trim();
  if (!s) return null;
  const ms = Date.parse(s);
  return Number.isFinite(ms) ? ms : null;
}

function normalizePromotionCode(input: unknown): PromoteAdServiceCodeDto | null {
  const normalized = String(input ?? '').trim().toUpperCase();
  return normalized ? (normalized as PromoteAdServiceCodeDto) : null;
}

function resolveActivePromotionCodes(ad: AdListItemDto, nowMs: number): PromoteAdServiceCodeDto[] {
  const paid = Array.isArray(ad.paidStatus) ? ad.paidStatus : [];
  if (paid.length === 0) return [];

  const activeCodes: PromoteAdServiceCodeDto[] = [];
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
  const uniqueCodes: PromoteAdServiceCodeDto[] = [];
  const seen = new Set<PromoteAdServiceCodeDto>();
  for (const code of activeCodes) {
    if (seen.has(code)) continue;
    seen.add(code);
    uniqueCodes.push(code);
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
  const image = resolveAdImage(ad);
  const address = buildListingAddressDisplay({
    addressRaw: ad.addressRaw,
    address: ad.address,
    city: ad.city_name,
    region: ad.region_name ?? ad.region,
  });
  const tone = buildListingPromotionTone({
    promotedNow: ad.status === 'ADVERTISED',
    paidStatusCodes: promotionCodesRaw,
  });

  const item: HomeSectionItem = {
    id: String(ad.id ?? `home-ad-${idx}`),
    title: ad.title?.trim() || copy.fallbackTitle,
    subtitle: resolveAdSubtitle(ad),
    priceKind: priceHint.kind === 'unknown' ? undefined : priceHint.kind,
    priceText: priceHint.text || undefined,
    currencyCode: ad.currency ?? 'сум',
    image,
    images: image ? [image] : undefined,
    addressText: address.text,
    promotionToneKey: tone.toneKey,
    promotionCodes: promotionCodesRaw.length > 0 ? promotionCodesRaw : undefined,
    badge: hasUrgent ? copy.urgentBadge : hasTop ? copy.highlightedBadge : undefined,
  };
  if (opts?.listRowKey) {
    item.listRowKey = opts.listRowKey;
  }
  return item;
}

