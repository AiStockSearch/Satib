import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors as colorsConstants } from '@/constants/Colors';
import type { AppRestyleTheme } from '@/theme/restyleTheme';
import type { AdvertisementViewProps } from '@/types/advertisementScreen.types';
import { AppHeader } from '@/wrapper/AppHeader';

import { AdvertisementSortModal, AdvertisementTitleSearchModal } from '@/components/Modal';
import { AdvertisementScreenFilterBar } from '@/screens/advertisement-screen/components/AdvertisementScreenFilterBar';
import { advertisementScreenStyles } from './Advertisement.screen.styles';
import { AdvertisementMyAdsPaginatedList } from './components/AdvertisementMyAdsPaginatedList';
import { AdvertisementScreenModals, pickAdvertisementScreenModalsProps } from './components/AdvertisementScreenModals';

const noop = () => undefined;
const noopStr = (_: string) => undefined;

export const AdvertisementScreenView = memo(function AdvertisementScreenView(props: AdvertisementViewProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  return (
    <View style={{ flex: 1,backgroundColor: colorsConstants.mainColor.background }}>
      <AppHeader
        title={props.headerTitle}
        canGoBack
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text}
        onPressBack={props.onPressBack}
        rightActions={[
          {
            key: 'filter',
            accessibilityLabel: props.filterLabel,
            icon: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' } as const,
            onPress: props.onPressHeaderStatus,
            ...(props.statusFilterBadgeCount > 0 ? { badge: props.statusFilterBadgeCount } : {}),
          },
        ]}
      />

      <AdvertisementScreenFilterBar
        sortSectionTitle={props.filterLabel}
        sortCurrentLabel={props.filterDescription}
        selectedSortId={props.selectedSortId}
        onPressOpenSortModal={props.onOpenSortModal ?? noop}
        searchValue={props.titleSearchValue ?? ''}
        onSearchChange={props.onTitleSearchChange ?? noopStr}
        searchPlaceholder={props.adListSearchPlaceholder ?? ''}
        hasActiveSearch={Boolean((props.titleSearchValue ?? '').trim())}
        onPressExpandSearchModal={props.onOpenTitleSearchModal ?? noop}
      />

      <AdvertisementMyAdsPaginatedList
        styles={advertisementScreenStyles}
        footerCaptionColor={colors.advertisementSecondaryBarText}
        listFooterTotalPrefix={props.listFooterTotalPrefix}
        listItemActionsCopy={props.listItemActionsCopy}
        myAdsEmptyStateCopy={props.myAdsEmptyStateCopy}
        listRef={props.listRef}
        items={props.items}
        listHasMore={props.listHasMore}
        onListLoadMore={props.onListLoadMore}
        isListLoading={props.isListLoading}
        listErrorText={props.listErrorText}
        onRetryList={props.onRetryList}
        onPressAdvertise={props.onPressAdvertise}
        onPressRepublish={props.onPressRepublish}
        onPressEdit={props.onPressEdit}
        onPressDelete={props.onPressDelete}
        onPressMore={props.onPressMore}
        onPressListingProduct={props.onPressListingProduct}
      />

      <AdvertisementScreenModals {...pickAdvertisementScreenModalsProps(props)} />

      <AdvertisementSortModal
        visible={props.sortModalVisible ?? false}
        options={props.sortOptions}
        selectedId={props.selectedSortId}
        onSelect={props.onSelectSorting}
        onClose={props.onCloseSortModal ?? noop}
      />

      <AdvertisementTitleSearchModal
        visible={props.titleSearchModalVisible ?? false}
        value={props.titleSearchValue ?? ''}
        onClose={props.onCloseTitleSearchModal ?? noop}
        onApply={(v) => props.onTitleSearchChange?.(v)}
      />
    </View>

  );
});
