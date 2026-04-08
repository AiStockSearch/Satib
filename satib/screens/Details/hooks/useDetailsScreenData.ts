import { useMemo } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';

import { adsApi, favoritesApi } from '@/api/ads';
import { usersApi } from '@/api/users';
import { userByIdQueryKey } from '@/api/users/userQueryKeys';
import type { MapPickerBrowseResult } from '@/navigation/types';
import type { ReviewsCountWordForms } from '@/screens/Reviews/utils/formatReviewsCountLabel';

import type { DetailsViewModel, UseDetailsScreenDataResult } from '../Details.types';
import { mergeListingSellerWithUserProfile } from '../utils/mergeListingSellerWithUserProfile';
import { emptyDetailsFallback, toDetailsViewModel } from '../utils/toDetailsViewModel';
import { useOptimisticFavorite } from './useOptimisticFavorite';
import { useResolvedListingAddress } from './useResolvedListingAddress';

type Params = {
  itemId: string;
  title: string | undefined;
  mapBrowseResult: MapPickerBrowseResult | null;
  sellerReviewsForms: ReviewsCountWordForms;
  onFavoriteToggleError?: () => void;
};

export function useDetailsScreenData({
  itemId,
  title,
  mapBrowseResult,
  sellerReviewsForms,
  onFavoriteToggleError,
}: Params): UseDetailsScreenDataResult {
  const queryClient = useQueryClient();
  const isItemIdReady = itemId.trim().length > 0;

  const detailsQuery = useQuery({
    queryKey: ['ads', 'details', itemId],
    queryFn: () => adsApi.getAdDetails(itemId),
    enabled: isItemIdReady,
    retry: 1,
    staleTime: 60_000,
  });

  const sellerIdForProfile = (detailsQuery.data?.seller?.id ?? '').trim();
  const sellerProfileQuery = useQuery({
    queryKey: userByIdQueryKey(sellerIdForProfile),
    queryFn: () => usersApi.getUserById(sellerIdForProfile),
    enabled: detailsQuery.isSuccess && sellerIdForProfile.length > 0,
    retry: 1,
    staleTime: 60_000,
  });

  const favoriteQuery = useQuery({
    queryKey: ['ads', 'favorites', 'check', itemId],
    queryFn: () => favoritesApi.check(itemId),
    enabled: isItemIdReady,
    retry: 1,
    staleTime: 30_000,
  });

  const vm = useMemo<DetailsViewModel>(() => {
    if (detailsQuery.data) {
      const base = toDetailsViewModel(detailsQuery.data);
      const profile = sellerProfileQuery.data;
      if (!profile) return base;
      return {
        ...base,
        seller: mergeListingSellerWithUserProfile(base.seller, profile, sellerReviewsForms),
      };
    }
    return emptyDetailsFallback(itemId, title);
  }, [detailsQuery.data, itemId, sellerProfileQuery.data, sellerReviewsForms, title]);

  const resolvedAddress = useResolvedListingAddress({ latitude: vm.latitude, longitude: vm.longitude });

  const vmForView = useMemo(() => {
    if (!mapBrowseResult) {
      if (!resolvedAddress) return vm;
      return {
        ...vm,
        locationTitle: resolvedAddress,
      };
    }
    return {
      ...vm,
      locationTitle: `${mapBrowseResult.address} (${mapBrowseResult.lat.toFixed(4)}, ${mapBrowseResult.lng.toFixed(4)})`,
    };
  }, [mapBrowseResult, resolvedAddress, vm]);

  const baseIsFavorite = favoriteQuery.data?.isFavorite ?? detailsQuery.data?.isFavorite ?? false;
  const favorite = useOptimisticFavorite({
    queryClient,
    itemId,
    isFavorite: baseIsFavorite,
    onFavoriteToggleError,
  });

  return {
    detailsQuery,
    favoriteQuery,
    vm,
    vmForView,
    isFavorite: favorite.isFavorite,
    onPressFavorite: favorite.onPressFavorite,
  };
}
