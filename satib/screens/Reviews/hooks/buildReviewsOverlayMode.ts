import type { ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState/wrapper/WrapperOverlayScreenState';

/**
 * Как Home: сначала стартовая загрузка, затем пусто (в т.ч. ошибка без данных), затем refreshing.
 */
export function buildReviewsOverlayMode(params: {
  isListEmpty: boolean;
  isInitialLoading: boolean;
  isRefreshing: boolean;
}): ScreenOverlayMode {
  if (params.isInitialLoading) return 'initialLoading';
  if (params.isListEmpty) return 'empty';
  if (params.isRefreshing) return 'refreshing';
  return 'none';
}
