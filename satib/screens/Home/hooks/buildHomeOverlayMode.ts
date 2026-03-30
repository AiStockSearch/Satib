import type { ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState';

export function buildHomeOverlayMode(params: {
  isAllEmpty: boolean;
  isInitialLoading: boolean;
  isRefreshing: boolean;
}): ScreenOverlayMode {
  if (params.isAllEmpty) return 'empty';
  if (params.isInitialLoading) return 'initialLoading';
  if (params.isRefreshing) return 'refreshing';
  return 'none';
}

