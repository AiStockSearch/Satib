import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import type { AppRestyleTheme } from '@/theme/restyleTheme';
import type { AdvertisementViewProps } from '@/types/advertisementScreen.types';

import { AppHeader } from '@/wrapper/AppHeader';

import { AdvertisementScreenFilterBar } from '@/screens/advertisement-screen/components/AdvertisementScreenFilterBar';
import { AdvertisementTitleSearchModal } from '@/screens/advertisement-screen/components/AdvertisementTitleSearchModal';
import { AdvertisementMyAdsPaginatedList } from './components/AdvertisementMyAdsPaginatedList';
import { pickAdvertisementScreenModalsProps, AdvertisementScreenModals } from './components/AdvertisementScreenModals';
import { advertisementScreenStyles } from './Advertisement.screen.styles';

const noop = () => undefined;

export const AdvertisementScreenView = memo(function AdvertisementScreenView(props: AdvertisementViewProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const screenThemed = useMemo(
    () => StyleSheet.create({ root: { backgroundColor: props.screenBg } }),
    [props.screenBg]
  );

  return (
    <View style={[advertisementScreenStyles.screen, screenThemed.root]}>
      <AppHeader
        variant='light'
        title={props.headerTitle}
        canGoBack
        onPressBack={props.onPressBack}
        rightActions={[
          {
            key: 'filter',
            accessibilityLabel: props.filterLabel,
            icon: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' } as const,
            onPress: props.onPressHeaderStatus,
            ...(props.cartCount > 0 ? { badge: props.cartCount } : {}),
          },
        ]}
      />

      <AdvertisementScreenFilterBar
        filterLabel={props.filterLabel}
        filterDescription={props.filterDescription}
        sortOptions={props.sortOptions}
        selectedSortId={props.selectedSortId}
        onSelectSorting={props.onSelectSorting}
        titleSearchValue={props.titleSearchValue ?? ''}
        onPressOpenTitleSearch={props.onOpenTitleSearchModal ?? noop}
      />

      <AdvertisementTitleSearchModal
        visible={props.titleSearchModalVisible ?? false}
        value={props.titleSearchValue ?? ''}
        onClose={props.onCloseTitleSearchModal ?? noop}
        onApply={(v) => props.onTitleSearchChange?.(v)}
      />

      <AdvertisementMyAdsPaginatedList
        styles={advertisementScreenStyles}
        footerCaptionColor={colors.advertisementSecondaryBarText}
        listRef={props.listRef}
        items={props.items}
        listHasMore={props.listHasMore}
        onListLoadMore={props.onListLoadMore}
        isListLoading={props.isListLoading}
        listErrorText={props.listErrorText}
        onRetryList={props.onRetryList}
        onPressAdvertise={props.onPressAdvertise}
        onPressEdit={props.onPressEdit}
        onPressDelete={props.onPressDelete}
        onPressMore={props.onPressMore}
      />

      <AdvertisementScreenModals {...pickAdvertisementScreenModalsProps(props)} />
    </View>
  );
});
