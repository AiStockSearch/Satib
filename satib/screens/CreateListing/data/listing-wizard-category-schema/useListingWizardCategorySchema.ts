import { useQuery } from '@tanstack/react-query';

import { categoriesApi } from '@/api/categories';

export function useListingWizardCategorySchema(params: { categoryId: string | null; locale: string }) {
  return useQuery({
    queryKey: ['listing-wizard', 'category-attributes-schema', params.categoryId, params.locale],
    enabled: Boolean(params.categoryId),
    queryFn: () => categoriesApi.getCategorySchema({ id: params.categoryId ?? '', lang: params.locale }),
    staleTime: 30 * 60 * 1000,
    retry: 1,
  });
}
