import type { ImageSourcePropType } from 'react-native';

import type { AdListItemDto } from '@/api/ads';
import { formatPriceAmount } from '@/utils/formatPrice';

import type { HomeSectionItem } from '../Home.types';
import { safeText } from './homeText';

export function resolveAdImage(ad: AdListItemDto): ImageSourcePropType | undefined {
  const photoUrl = Array.isArray(ad.photos) ? ad.photos[0]?.url : undefined;
  const remoteUrl = photoUrl ?? ad.previewUrl ?? undefined;
  return remoteUrl ? { uri: remoteUrl } : undefined;
}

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

export function mapAdToHomeItem(ad: AdListItemDto, idx: number, opts?: { listRowKey?: string }): HomeSectionItem {
  const urgency = ad as AdListItemDto & { isUrgent?: boolean; isHighlighted?: boolean };
  const item: HomeSectionItem = {
    id: String(ad.id ?? `home-ad-${idx}`),
    title: ad.title?.trim() || 'Объявление',
    subtitle: resolveAdSubtitle(ad),
    priceText: formatPriceAmount(ad.price),
    currencyCode: ad.currency ?? 'сум',
    image: resolveAdImage(ad),
    badge: urgency.isUrgent ? 'Срочно' : urgency.isHighlighted ? 'Топ' : undefined,
  };
  if (opts?.listRowKey) {
    item.listRowKey = opts.listRowKey;
  }
  return item;
}

