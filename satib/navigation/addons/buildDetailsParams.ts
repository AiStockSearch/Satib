import type { AppStackParamList } from '../types';
import type { AdLocationSnapshotDto } from '@/api/ads/ads.types';

type DetailsParams = AppStackParamList['Details'];

export type DetailsPriceSource = {
  priceText?: string | null;
  priceKind?: 'fixed' | 'free' | 'exchange' | 'negotiable' | null;
};

export function buildDetailsParamsFromCard(input: {
  itemId: string;
  title?: string;
  price?: DetailsPriceSource;
  locationSnapshot?: AdLocationSnapshotDto;
}): DetailsParams {
  const priceText = (input.price?.priceText ?? '').trim();
  const priceKind = (input.price?.priceKind ?? null) || null;

  const priceHint: DetailsParams['priceHint'] =
    priceText.length > 0
      ? { kind: priceKind ?? 'unknown', text: priceText }
      : undefined;

  return {
    itemId: input.itemId,
    title: input.title,
    priceHint,
    ...(input.locationSnapshot ? { locationSnapshot: input.locationSnapshot } : {}),
  };
}

