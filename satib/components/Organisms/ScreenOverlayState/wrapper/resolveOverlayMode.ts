export type OverlayMode = 'none' | 'empty' | 'initialLoading' | 'refreshing' | 'error';

type ResolveOverlayModeParams = {
  hasData: boolean;
  isInitialLoading: boolean;
  isRefreshing: boolean;
  isError: boolean;
  isEmpty?: boolean;
};

export function resolveOverlayMode(params: ResolveOverlayModeParams): OverlayMode {
  const { hasData, isInitialLoading, isRefreshing, isError, isEmpty } = params;

  // 1. Первичная загрузка без данных
  if (isInitialLoading && !hasData) return 'initialLoading';

  // 2. Ошибка без данных
  if (isError && !hasData) return 'error';

  // 3. Явно пусто (или просто нет данных)
  if (isEmpty === true || !hasData) return 'empty';

  // 4. Фоновое обновление при наличии данных
  if (isRefreshing) return 'refreshing';

  return 'none';
}