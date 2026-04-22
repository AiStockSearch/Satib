import { useMemo } from 'react';
import { useInfiniteQuery, useQuery, useQueryClient } from '@tanstack/react-query';

import { adsApi, favoritesApi } from '@/api/ads';
import { usersApi } from '@/api/users';
import { userByIdQueryKey } from '@/api/users/userQueryKeys';
import type { MapPickerBrowseResult } from '@/navigation/types';
import type { ReviewsCountWordForms } from '@/screens/Reviews/utils/formatReviewsCountLabel';
import { formatListingPriceText } from '@/utils/formatPrice';

import type { DetailsViewModel, UseDetailsScreenDataResult } from '../Details.types';
import { mergeListingSellerWithUserProfile } from '../utils/mergeListingSellerWithUserProfile';
import { emptyDetailsFallback, toDetailsViewModel } from '../utils/toDetailsViewModel';
import { useHybridFavorite, type HybridFavoritePaymoSnapshot } from './useHybridFavorite';
import type { AdLocationSnapshotDto } from '@/api/ads/ads.types';
import { resolveAdSubtitle } from '@/screens/Home/domain';

type Params = {
  itemId: string;
  title: string | undefined;
  mapBrowseResult: MapPickerBrowseResult | null;
  locationSnapshot?: AdLocationSnapshotDto;
  priceHint?: { kind: 'fixed' | 'free' | 'exchange' | 'negotiable' | 'unknown'; text: string };
  sellerReviewsForms: ReviewsCountWordForms;
  onFavoriteToggleError?: () => void;
};

export function useDetailsScreenData({
  itemId,
  title,
  mapBrowseResult,
  locationSnapshot,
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

  console.log('detailsQuery', detailsQuery.data);

  const sellerIdForProfile = (detailsQuery.data?.seller?.id ?? '').trim();
  const sellerProfileQuery = useQuery({
    queryKey: userByIdQueryKey(sellerIdForProfile),
    queryFn: () => usersApi.getUserById(sellerIdForProfile),
    enabled: detailsQuery.isSuccess && sellerIdForProfile.length > 0,
    retry: 1,
    staleTime: 60_000,
  });

  const fallbackRecommendationsQuery = useInfiniteQuery({
    queryKey: ['ads', 'details', 'fallback-recommendations', itemId],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) => adsApi.getAds({ limit: 12, cursor: pageParam }),
    getNextPageParam: (lastPage) => {
      if (lastPage.hasMore === false) return undefined;
      return lastPage.nextCursor ?? undefined;
    },
    enabled: isItemIdReady && detailsQuery.isSuccess && (detailsQuery.data?.similarItems?.length ?? 0) === 0,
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

  const vmWithFallbackSimilarItems = useMemo<DetailsViewModel>(() => {
    if (vm.similarItems.length > 0) return vm;
    const fallbackRows = (fallbackRecommendationsQuery.data?.pages ?? [])
      .flatMap((page) => page.data ?? [])
      .filter((ad) => String(ad.id ?? '').trim().length > 0)
      .filter((ad) => String(ad.id).trim() !== itemId.trim())
      .map((ad) => {
        const priceText = ad.isFree
          ? 'Бесплатно'
          : ad.isExchange
            ? 'Обмен'
            : ad.isNegotiable || ad.price == null
              ? 'Договорная'
              : formatListingPriceText(String(ad.price));
        const imageUri =
          (Array.isArray(ad.photos) ? String(ad.photos[0]?.url ?? '').trim() : '') ||
          String(ad.previewUrl ?? '').trim();
        return {
          id: String(ad.id),
          title: String(ad.title ?? '').trim(),
          priceText,
          locationText: resolveAdSubtitle(ad),
          imageUri,
          isFavorite: false,
        };
      })
      .filter((item) => item.imageUri.length > 0);
    if (fallbackRows.length === 0) return vm;
    return {
      ...vm,
      similarItems: fallbackRows,
    };
  }, [fallbackRecommendationsQuery.data?.pages, itemId, vm]);

  const canLoadMoreSimilar = useMemo(() => {
    if (vm.similarItems.length > 0) return false;
    return Boolean(fallbackRecommendationsQuery.hasNextPage);
  }, [fallbackRecommendationsQuery.hasNextPage, vm.similarItems.length]);

  const isLoadingMoreSimilar = useMemo(() => {
    if (vm.similarItems.length > 0) return false;
    return fallbackRecommendationsQuery.isFetchingNextPage;
  }, [fallbackRecommendationsQuery.isFetchingNextPage, vm.similarItems.length]);

  const onLoadMoreSimilar = useMemo(
    () => () => {
      if (!fallbackRecommendationsQuery.hasNextPage || fallbackRecommendationsQuery.isFetchingNextPage) return;
      void fallbackRecommendationsQuery.fetchNextPage();
    },
    [
      fallbackRecommendationsQuery.fetchNextPage,
      fallbackRecommendationsQuery.hasNextPage,
      fallbackRecommendationsQuery.isFetchingNextPage,
    ]
  );

  const vmForView = useMemo(() => {
    if (!mapBrowseResult) {
      const snapshotAddress = String(locationSnapshot?.addressLabel ?? '').trim();
      if (!snapshotAddress) return vmWithFallbackSimilarItems;
      return {
        ...vmWithFallbackSimilarItems,
        locationTitle: snapshotAddress,
        locationSubtitle: vmWithFallbackSimilarItems.locationSubtitle,
        latitude: locationSnapshot?.latitude ?? vmWithFallbackSimilarItems.latitude,
        longitude: locationSnapshot?.longitude ?? vmWithFallbackSimilarItems.longitude,
      };
    }
    return {
      ...vmWithFallbackSimilarItems,
      locationTitle: `${mapBrowseResult.address} (${mapBrowseResult.lat.toFixed(4)}, ${mapBrowseResult.lng.toFixed(4)})`,
    };
  }, [
    locationSnapshot?.addressLabel,
    locationSnapshot?.latitude,
    locationSnapshot?.longitude,
    mapBrowseResult,
    vmWithFallbackSimilarItems,
  ]);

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
    canLoadMoreSimilar,
    isLoadingMoreSimilar,
    onLoadMoreSimilar,
    isFavorite: favorite.isFavorite,
    onPressFavorite: favorite.onPressFavorite,
  };
}
