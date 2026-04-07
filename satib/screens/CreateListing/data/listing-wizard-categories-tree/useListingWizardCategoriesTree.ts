import { useQuery } from '@tanstack/react-query';

import { categoriesApi } from '@/api/categories';
import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';

export function useListingWizardCategoriesTree(settings: SatibRuntimeSettings) {
  return useQuery({
    queryKey: ['listing-wizard', 'categories-tree', settings.market, settings.locale, settings.versionTree],
    queryFn: () =>
      categoriesApi.getCategoriesTree({
        market: settings.market,
        locale: settings.locale,
        version: settings.versionTree,
      }),
    staleTime: 30 * 60 * 1000,
    retry: 1,
  });
}
