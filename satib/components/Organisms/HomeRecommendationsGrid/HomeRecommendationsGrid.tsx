import { useTheme } from '@shopify/restyle';
import { memo, useCallback, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useLingui } from '@lingui/react';

import { HomeOfferTwoColumnGridList } from '@/components/Molecules/HomeOfferCard/HomeOfferTwoColumnGridList';
import { HomeOfferCardGrid } from '@/components/Molecules/HomeOfferCard';
import { HomeSectionHeader } from '@/components/Molecules/HomeSectionHeader';

import { homeSectionRowKey, type HomeSectionItem } from '@/screens/Home/Home.types';
import type { HomeRecommendationsFavoriteControls } from '@/features/favorites';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { s, vs } from '@/utils/scale';
import { Typography } from '@/components/Typography';
import { withRuntimeSafeBlock } from '@/core/runtime';
import { colors as colorsConstants } from '@/constants/Colors';

export type HomeRecommendationsGridProps = {
  title: string;
  items: HomeSectionItem[];
  onPressItem: (item: HomeSectionItem) => void;
  recommendationsFavorite?: HomeRecommendationsFavoriteControls;
  /** Нужен для совместимости на других экранах. */
  titlePresentation?: 'appHeader' | 'sectionHeader';
  emptyText?: string;
  emptyDescription?: string;
};

const HomeRecommendationsGridItem = memo(function HomeRecommendationsGridItem({
  item,
  onPressItem,
  recommendationsFavorite,
}: {
  item: HomeSectionItem;
  onPressItem: (item: HomeSectionItem) => void;
  recommendationsFavorite?: HomeRecommendationsFavoriteControls;
}) {
  const rowKey = homeSectionRowKey(item);
  const fav = recommendationsFavorite;
  const isFav = fav ? fav.isPinned(item.id) : false;

  const handlePress = useCallback(() => onPressItem(item), [item, onPressItem]);
  const handleFavorite = useCallback(() => {
    fav?.onToggle(item);
  }, [fav, item]);

  return (
    <HomeOfferCardGrid
      item={item}
      onPress={handlePress}
      testID={`home-offer-card-${rowKey}`}
      isFavorite={fav ? isFav : undefined}
      onPressFavorite={fav ? handleFavorite : undefined}
      favoriteAddA11yLabel={fav?.addFavoriteA11yLabel}
      favoriteRemoveA11yLabel={fav?.removeFavoriteA11yLabel}
    />
  );
});

const HomeRecommendationsGridBase = memo(function HomeRecommendationsGrid({
  title,
  items,
  onPressItem,
  recommendationsFavorite,
  emptyText = 'У вас пока нет избранных',
  emptyDescription = 'Здесь будут отображаться объявления, которые вам могут понравиться',
  titlePresentation = 'sectionHeader',
}: HomeRecommendationsGridProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        emptyTitleText: {
          fontSize: s(16),
          lineHeight: vs(16),
          color: theme.colors.listingDetailsTextPrimary,
          textAlign: 'center',
        },
        emptyDescriptionText: {
          marginTop: vs(14),
          marginHorizontal: s(24),
          fontSize: s(12),
          lineHeight: vs(12),
          color: theme.colors.listingDetailsTextSecondary,
          textAlign: 'center',
        },
        empty: {
          marginTop: vs(28),
          paddingHorizontal: vs(20),
          paddingTop: vs(8),
          justifyContent: 'center',
          alignItems: 'center',
        },
        wrap: {
          marginTop: vs(18),
        },
        gridContent: {
          paddingBottom: vs(24),
          paddingHorizontal: s(8),
        },
        columnWrap: {
          justifyContent: 'flex-start',
        },
        gridCell: {
          width: '50%',
          paddingHorizontal: s(4),
        },
      }),
    [theme.colors]
  );

  const showTitle = title.length > 0;

  const renderItem = useCallback(
    ({ item }: { item: HomeSectionItem }) => (
      <View style={styles.gridCell}>
        <HomeRecommendationsGridItem
          item={item}
          onPressItem={onPressItem}
          recommendationsFavorite={recommendationsFavorite}
        />
      </View>
    ),
    [onPressItem, recommendationsFavorite, styles.gridCell]
  );

  const keyExtractor = useCallback((item: HomeSectionItem) => homeSectionRowKey(item), []);

  if (items.length === 0) {
    return (
      <View style={styles.empty}>
        <Typography weight='semibold' style={styles.emptyTitleText}>
          {emptyText}
        </Typography>
        <Typography weight='regular' style={styles.emptyDescriptionText}>
          {emptyDescription}
        </Typography>
      </View>
    );
  }

  return (
    <View style={styles.wrap} testID='home-recommendations-grid'>
      {showTitle && titlePresentation === 'appHeader' ? <AppHeader title={title} withoutInsets
      backgroundColor={colorsConstants.mainColor.background}
      actionGlyphTint={colorsConstants.mainColor.text}
      /> : null}
      {showTitle && titlePresentation === 'sectionHeader' ? <HomeSectionHeader title={title} /> : null}
      <HomeOfferTwoColumnGridList<HomeSectionItem>
        testID='home-recommendations-grid-list'
        data={items}
        extraData={`${i18n.locale}:${recommendationsFavorite?.pinnedListSignature ?? ''}`}
        keyExtractor={keyExtractor}
        numColumns={2}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.gridContent}
        columnWrapperStyle={styles.columnWrap}
        renderItem={renderItem}
      />
    </View>
  );
});

export const HomeRecommendationsGrid = withRuntimeSafeBlock(HomeRecommendationsGridBase, {
  blockName: 'HomeRecommendationsGrid',
});

