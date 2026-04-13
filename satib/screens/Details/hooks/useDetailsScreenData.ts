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
import { useHybridFavorite, type HybridFavoritePaymoSnapshot } from './useHybridFavorite';
import { useResolvedListingAddress } from './useResolvedListingAddress';

type Params = {
  itemId: string;
  title: string | undefined;
  mapBrowseResult: MapPickerBrowseResult | null;
  priceHint?: { kind: 'fixed' | 'free' | 'exchange' | 'negotiable' | 'unknown'; text: string };
  sellerReviewsForms: ReviewsCountWordForms;
  onFavoriteToggleError?: () => void;
};

export function useDetailsScreenData({
  itemId,
  title,
  mapBrowseResult,
  priceHint,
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
      const hintedPriceText = (priceHint?.text ?? '').trim();
      const nextBase =
        base.priceText.trim().length === 0 && hintedPriceText.length > 0
          ? { ...base, priceText: hintedPriceText }
          : base;
      const profile = sellerProfileQuery.data;
      if (!profile) return nextBase;
      return {
        ...nextBase,
        seller: mergeListingSellerWithUserProfile(nextBase.seller, profile, sellerReviewsForms),
      };
    }
    const hintedPriceText = (priceHint?.text ?? '').trim();
    return hintedPriceText.length > 0
      ? { ...emptyDetailsFallback(itemId, title), priceText: hintedPriceText }
      : emptyDetailsFallback(itemId, title);
  }, [detailsQuery.data, itemId, priceHint?.text, sellerProfileQuery.data, sellerReviewsForms, title]);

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

  const getPaymoSnapshot = useMemo(
    () =>
      (): HybridFavoritePaymoSnapshot | null => {
        const id = itemId.trim();
        if (!id) return null;
        const firstImage = vm.images[0]?.uri;
        return {
          title: vm.title,
          priceText: vm.priceText,
          imageUri: typeof firstImage === 'string' ? firstImage : '',
          locationLine: [vm.locationTitle, vm.locationSubtitle]
            .map((x) => (typeof x === 'string' ? x.trim() : ''))
            .filter(Boolean)
            .join(', '),
        };
      },
    [itemId, vm.images, vm.locationSubtitle, vm.locationTitle, vm.priceText, vm.title]
  );

  const favorite = useHybridFavorite({
    queryClient,
    itemId,
    serverIsFavorite: baseIsFavorite,
    onFavoriteToggleError,
    getPaymoSnapshot,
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
