export function getAdsPath(): string {
  return '/ads';
}

export function getMyAdsPath(): string {
  return '/ads/my';
}

export function getRecommendedAdsPath(): string {
  return '/ads/recommended';
}

export function getAdDetailsPath(adId: string): string {
  return `/ads/${encodeURIComponent(adId)}`;
}

export function getPromoteAdPath(adId: string): string {
  return `/ads/${encodeURIComponent(adId)}/promote`;
}

export function getBumpFreeAdPath(adId: string): string {
  return `/ads/${encodeURIComponent(adId)}/bump-free`;
}

export function getArchiveAdPath(adId: string): string {
  return `/ads/${encodeURIComponent(adId)}/archive`;
}

export function getCheckFavoritePath(adId: string): string {
  return `/ads/favorites/check/${encodeURIComponent(adId)}`;
}

export function getFavoritePath(adId: string): string {
  return `/ads/favorites/${encodeURIComponent(adId)}`;
}

