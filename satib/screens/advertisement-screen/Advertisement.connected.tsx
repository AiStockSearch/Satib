import React, { memo, useCallback, useMemo, type ReactElement } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { useColorScheme } from '@/components/useColorScheme';
import type { AppStackParamList } from '@/navigation/types';

import { AdvertisementScreenView } from '@/screens/advertisement-screen/Advertisement.screen';
import type { AdvertisementItemModel, AdvertisementViewProps } from '@/types/advertisementScreen.types';

function AdvertisementScreenInner(): ReactElement {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';
  const headerTitle = i18n._(t`Мои объявления`);
  const filterLabel = i18n._(t`Все объявления 2`);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Profile');
  }, [navigation]);

  const onPressFilter = useCallback(() => undefined, []);
  const onPressSearch = useCallback(() => undefined, []);
  const onPressAdvertise = useCallback((_id: string) => undefined, []);
  const onPressEdit = useCallback((_id: string) => undefined, []);
  const onPressDelete = useCallback((_id: string) => undefined, []);
  const onPressMore = useCallback((_id: string) => undefined, []);

  const items = useMemo<AdvertisementItemModel[]>(
    () => [
      {
        id: 'ad-1',
        title: 'HP Pavilion 15, 2021 года выпуска...',
        priceText: '278 878 сум',
        locationText: 'Ташкент, Алмазарский р-н',
        status: 'active',
        statusText: 'Активно еще 13 дней',
        counts: { views: 15, likes: 15, calls: 15, messages: 15 },
      },
      {
        id: 'ad-2',
        title: 'HP Pavilion 15, 2021 года выпуска...',
        priceText: '278 878 сум',
        locationText: 'Ташкент, Алмазарский р-н',
        status: 'moderation',
        statusText: 'Проверяется модератором',
        statusHint: 'Обычно это занимает до 24 часов',
        counts: { views: 0, likes: 0, calls: 0, messages: 0 },
      },
    ],
    []
  );

  const viewProps = useMemo<AdvertisementViewProps>(() => {
    return {
      screenBg,
      headerTitle,
      cartCount: 5,
      filterLabel,
      items,
      onPressBack,
      onPressFilter,
      onPressSearch,
      onPressAdvertise,
      onPressEdit,
      onPressDelete,
      onPressMore,
    };
  }, [
    filterLabel,
    headerTitle,
    items,
    onPressAdvertise,
    onPressBack,
    onPressDelete,
    onPressEdit,
    onPressFilter,
    onPressMore,
    onPressSearch,
    screenBg,
  ]);

  return (
    <AdvertisementScreenView {...viewProps} />
  );
}

export default memo(AdvertisementScreenInner);
