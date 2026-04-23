type FavoriteMarkerLike = {
  isFavorite?: unknown;
};

export function shouldShowFavoriteHeart(marker: FavoriteMarkerLike): boolean {
  const value = marker.isFavorite;

  if (typeof value === 'boolean') {
    return value;
  }

  if (typeof value === 'number') {
    return value === 1;
  }

  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    return normalized === 'true' || normalized === '1';
  }

  return false;
}
