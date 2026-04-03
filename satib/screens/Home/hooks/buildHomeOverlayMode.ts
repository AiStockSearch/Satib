import type { ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState';

export function buildHomeOverlayMode(params: {
  isAllEmpty: boolean;
  isInitialLoading: boolean;
  isRefreshing: boolean;
}): ScreenOverlayMode {
  // Initial batch must win over empty (RFC: do not drop global loader too early).
  if (params.isInitialLoading) return 'initialLoading';
  if (params.isAllEmpty) return 'empty';
  if (params.isRefreshing) return 'refreshing';
  return 'none';
}

