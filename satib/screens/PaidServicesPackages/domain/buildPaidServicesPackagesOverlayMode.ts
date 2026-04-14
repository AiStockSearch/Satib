export type PaidServicesOverlayMode =
  | 'none'
  | 'initialLoading'
  | 'refreshing'
  | 'empty'
  | 'error';

type BuildPaidServicesPackagesOverlayModeParams = {
  isInitialLoading: boolean;
  isRefreshing: boolean;
  isEmpty: boolean;
  hasError: boolean;
};

export function buildPaidServicesPackagesOverlayMode({
  isInitialLoading,
  isRefreshing,
  isEmpty,
  hasError,
}: BuildPaidServicesPackagesOverlayModeParams): PaidServicesOverlayMode {
  if (isInitialLoading) return 'initialLoading';
  if (hasError) return 'error';
  if (isEmpty) return 'empty';
  if (isRefreshing) return 'refreshing';
  return 'none';
}
