import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { useQuery } from '@tanstack/react-query';

import { adsApi, favoritesApi } from '@/api/ads';
import { usersApi } from '@/api/users';
import { userByIdQueryKey } from '@/api/users/userQueryKeys';
import { useOpenStreetMap } from '@/hooks/useOpenStreetMap';
import type { AppStackParamList, MapPickerBrowseResult } from '@/navigation/types';

import type { DetailsViewModel } from '../Details.types';
import { mergeListingSellerWithUserProfile } from '../utils/mergeListingSellerWithUserProfile';
import { emptyDetailsFallback, toDetailsViewModel } from '../utils/toDetailsViewModel';

type Params = {
  itemId: string;
  title: string | undefined;
  route: RouteProp<AppStackParamList, 'Details'>;
  navigation: NativeStackNavigationProp<AppStackParamList, 'Details'>;
};

export function useDetailsScreenData({ itemId, title, route, navigation }: Params) {
  const [mapBrowseResult, setMapBrowseResult] = useState<MapPickerBrowseResult | null>(null);
  const [favoriteOptimistic, setFavoriteOptimistic] = useState<boolean | null>(null);
  const { resolveAddressByCoordinates } = useOpenStreetMap();

  const detailsQuery = useQuery({
    queryKey: ['ads', 'details', itemId],
    queryFn: () => adsApi.getAdDetails(itemId),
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
    retry: 1,
    staleTime: 30_000,
  });

  const isFavorite = favoriteOptimistic ?? favoriteQuery.data?.isFavorite ?? detailsQuery.data?.isFavorite ?? false;

  const vm = useMemo<DetailsViewModel>(() => {
    if (detailsQuery.data) {
      const base = toDetailsViewModel(detailsQuery.data);
      const profile = sellerProfileQuery.data;
      if (!profile) return base;
      return {
        ...base,
        seller: mergeListingSellerWithUserProfile(base.seller, profile),
      };
    }
    return emptyDetailsFallback(itemId, title);
  }, [detailsQuery.data, itemId, title, sellerProfileQuery.data]);

  const vmForView = useMemo(() => {
    if (!mapBrowseResult) {
      return vm;
    }
    return {
      ...vm,
      locationTitle: `${mapBrowseResult.address} (${mapBrowseResult.lat.toFixed(4)}, ${mapBrowseResult.lng.toFixed(4)})`,
    };
  }, [mapBrowseResult, vm]);

  useEffect(() => {
    const incoming = route.params.mapPickerBrowseResult;
    if (!incoming) {
      return;
    }
    setMapBrowseResult(incoming);
    navigation.setParams({ mapPickerBrowseResult: undefined });
  }, [navigation, route.params.mapPickerBrowseResult]);

  useEffect(() => {
    let cancelled = false;
    void resolveAddressByCoordinates({ latitude: vm.latitude, longitude: vm.longitude }).then((resolved) => {
      if (!resolved || cancelled) return;
    });
    return () => {
      cancelled = true;
    };
  }, [resolveAddressByCoordinates, vm.latitude, vm.longitude]);

  const onPressFavorite = useCallback(() => {
    const next = !isFavorite;
    setFavoriteOptimistic(next);
    const action = next ? favoritesApi.add : favoritesApi.remove;
    void action(itemId)
      .then(() => {
        setFavoriteOptimistic(null);
        void favoriteQuery.refetch();
      })
      .catch(() => {
        setFavoriteOptimistic(null);
        Alert.alert('Ошибка', 'Не удалось обновить избранное. Попробуйте ещё раз.');
      });
  }, [favoriteQuery, isFavorite, itemId]);

  return {
    detailsQuery,
    favoriteQuery,
    vm,
    vmForView,
    isFavorite,
    onPressFavorite,
  };
}
