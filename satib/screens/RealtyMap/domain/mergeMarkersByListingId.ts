export type MarkerLike = {
  listingId: string;
  categorySlug?: string | null;
  subcategorySlug?: string | null;
  priceLabel?: string | null;
  isFavorite?: unknown;
};

export function mergeMarkersByListingId<T extends MarkerLike>(
  previous: readonly T[],
  incoming: readonly T[],
): T[] {
  const merged = new Map<string, T>();

  for (const marker of previous) {
    merged.set(marker.listingId, marker);
  }

  for (const marker of incoming) {
    merged.set(marker.listingId, marker);
  }

  return Array.from(merged.values());
}
