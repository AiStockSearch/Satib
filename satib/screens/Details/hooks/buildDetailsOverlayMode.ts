import type { UseQueryResult } from '@tanstack/react-query';

export type DetailsScreenOverlayMode = 'none' | 'empty' | 'initialLoading';

export function buildDetailsOverlayMode(
  query: Pick<UseQueryResult<unknown, unknown>, 'isPending' | 'isError' | 'data'>
): DetailsScreenOverlayMode {
  const hasData = query.data !== undefined && query.data !== null;
  if (query.isPending && !hasData) {
    return 'initialLoading';
  }
  if (query.isError && !hasData) {
    return 'empty';
  }
  return 'none';
}
