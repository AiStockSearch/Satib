import React, { memo, useCallback, useMemo, useRef, useState, type ReactElement } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { ScrollPaginatedFlatListHandle } from '@/wrapper/ScrollPaginatedFlatList';
import { useColorScheme } from '@/components/useColorScheme';
import type { AppStackParamList } from '@/navigation/types';

import { AdvertisementScreenView } from '@/screens/advertisement-screen/Advertisement.screen';
import type { AdvertisementItemModel, AdvertisementViewProps } from '@/types/advertisementScreen.types';

const PAGE_SIZE = 10;
const TOTAL_ITEMS = 45;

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

  const fullCatalog = useMemo<AdvertisementItemModel[]>(() => {
    const out: AdvertisementItemModel[] = [];
    for (let i = 0; i < TOTAL_ITEMS; i += 1) {
      const moderated = i % 4 === 1;
      out.push({
        id: `ad-${i + 1}`,
        title: `HP Pavilion 15, объявление ${i + 1}...`,
        priceText: '278 878 сум',
        locationText: 'Ташкент, Алмазарский р-н',
        status: moderated ? 'moderation' : 'active',
        statusText: moderated ? 'Проверяется модератором' : 'Активно еще 13 дней',
        statusHint: moderated ? 'Обычно это занимает до 24 часов' : undefined,
        counts: { views: i, likes: i, calls: i, messages: i },
      });
    }
    return out;
  }, []);

  const items = useMemo(() => fullCatalog.slice(0, PAGE_SIZE), [fullCatalog]);

  const listRef = useRef<ScrollPaginatedFlatListHandle<AdvertisementItemModel>>(null);
  const loadedEndRef = useRef(PAGE_SIZE);
  const [listHasMore, setListHasMore] = useState(true);

  const onListLoadMore = useCallback(() => {
    const end = loadedEndRef.current;
    if (end >= fullCatalog.length) {
      listRef.current?.cancelLoadMore();
      setListHasMore(false);
      return;
    }

    setTimeout(() => {
      const next = Math.min(end + PAGE_SIZE, fullCatalog.length);
      const slice = fullCatalog.slice(end, next);
      loadedEndRef.current = next;
      if (next >= fullCatalog.length) {
        setListHasMore(false);
      }
      listRef.current?.appendItems(slice);
    }, 400);
  }, [fullCatalog]);

  const viewProps = useMemo<AdvertisementViewProps>(() => {
    return {
      screenBg,
      headerTitle,
      cartCount: 5,
      filterLabel,
      items,
      listRef,
      listHasMore,
      onListLoadMore,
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
    listHasMore,
    onListLoadMore,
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
