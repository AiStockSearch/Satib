import type { UseQueryResult } from '@tanstack/react-query';

import type { DetailsScreenOverlayMode } from '../Details.types';

export type { DetailsScreenOverlayMode } from '../Details.types';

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
