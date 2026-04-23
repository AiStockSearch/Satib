export function getAdsPath(): string {
  return '/ads';
}

export function getSearchAdsPath(): string {
  return '/search/ads';
}

export function getSearchMapAdsPath(): string {
  return '/ads/search/map';
}

export function getSearchMapPointAdsPath(): string {
  return '/ads/search/map/point';
}

export function getResolveLocationPath(): string {
  return '/ads/resolve';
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

/** PATCH update / republish — тот же путь, что и детали объявления. */
export function getUpdateAdPath(adId: string): string {
  return getAdDetailsPath(adId);
}

export function getPromoteAdPath(adId: string): string {
  return `/ads/${encodeURIComponent(adId)}/promote`;
}

export function getPromoteGroupPath(): string {
  return '/ads/promote/group';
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

export function getFavoritesBulkCheckPath(): string {
  return '/ads/favorites/check';
}

export function getFavoritesListPath(): string {
  return '/ads/favorites';
}

/** `GET /ads/regions` — плоский список регионов UZ/TJ (Swagger: Location). */
export function getAdsRegionsListPath(): string {
  return '/ads/regions';
}

/** `GET /ads/regions/tree` — регионы с городами/районами (Swagger: Location). */
export function getAdsRegionsTreePath(): string {
  return '/ads/regions/tree';
}

export function getVehicleYearsPath(): string {
  return '/ads/attributes/vehicle-years';
}

export function getVehicleMakesPath(): string {
  return '/ads/attributes/vehicle-makes';
}

export function getVehicleModelsPath(): string {
  return '/ads/attributes/vehicle-models';
}
