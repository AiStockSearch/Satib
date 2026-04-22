import { ListingActionToolbar } from '@/components/Molecules/ListingActionToolbar';
import { HomeOfferCardGrid } from '@/components/Molecules/HomeOfferCard';
import { HomeRecommendationsLoadMore } from '@/components/Organisms/HomeRecommendationsLoadMore';
import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import type { HomeRecommendationsFavoriteControls } from '@/features/favorites';
import { HomeOfferTwoColumnGridList } from '@/components/Molecules/HomeOfferCard/HomeOfferTwoColumnGridList';
import { homeSectionRowKey, type HomeSectionItem } from '@/screens/Home/Home.types';
import { ms, s, vs } from '@/utils/scale';
import { AppHeader } from '@/wrapper/AppHeader';
import { memo, useCallback, useMemo, useRef } from 'react';
import { ActivityIndicator, Animated, KeyboardAvoidingView, Platform, Pressable, StyleSheet, View, Vibration } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

import type { HomeSearchViewProps } from './HomeSearch.types';

const HomeSearchResultRow = memo(function HomeSearchResultRow({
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
      isFavorite={fav ? isFav : undefined}
      onPressFavorite={fav ? handleFavorite : undefined}
      favoriteAddA11yLabel={fav?.addFavoriteA11yLabel}
      favoriteRemoveA11yLabel={fav?.removeFavoriteA11yLabel}
      testID={`home-search-item-${rowKey}`}
    />
  );
});

export function HomeSearchView({
  headerCopy,
  copy,
  filterSummaryTags = [],
  query,
  onChangeQuery,
  onSubmitQuery,
  onPressSort,
  onPressFilters,
  showOnMap = false,
  showOnMapLabel,
  onPressShowOnMap,
  onRemoveFilterTag,
  sortActive,
  filtersBadgeVisible,
  items,
  isInitialState,
  isSearchPending = false,
  hasCompletedSearchCycle = false,
  onPressItem,
  recommendationsFavorite,
  onEndReached,
  isFetchingNextPage = false,
  canLoadMore = false,
  onPressLoadMore,
}: HomeSearchViewProps) {
  const showEmptyResults = !isInitialState && !isSearchPending && hasCompletedSearchCycle && items.length === 0;
  const showSearchLoading = !isInitialState && isSearchPending;
  const tagAnimationsRef = useRef<Record<string, Animated.Value>>({});

  const getTagAnimation = useCallback((tagId: string) => {
    if (!tagAnimationsRef.current[tagId]) {
      tagAnimationsRef.current[tagId] = new Animated.Value(1);
    }
    return tagAnimationsRef.current[tagId];
  }, []);

  const onPressRemoveTag = useCallback(
    (tagId: string) => {
      Vibration.vibrate(10);
      const animatedValue = getTagAnimation(tagId);
      if (process.env.NODE_ENV === 'test') {
        onRemoveFilterTag?.(tagId);
        return;
      }
      Animated.parallel([
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onRemoveFilterTag?.(tagId);
        animatedValue.setValue(1);
      });
    },
    [getTagAnimation, onRemoveFilterTag]
  );

  const renderSearchResult = useCallback(
    ({ item }: { item: HomeSectionItem }) => (
      <HomeSearchResultRow
        item={item}
        onPressItem={onPressItem}
        recommendationsFavorite={recommendationsFavorite}
      />
    ),
    [onPressItem, recommendationsFavorite]
  );

  const keyExtractor = useCallback((item: HomeSectionItem) => homeSectionRowKey(item), []);

  const listExtraData = useMemo(
    () => `${isFetchingNextPage ? '1' : '0'}:${recommendationsFavorite?.pinnedListSignature ?? ''}`,
    [isFetchingNextPage, recommendationsFavorite?.pinnedListSignature]
  );

  return (
    <View style={[styles.container, { backgroundColor: colorsConstants.mainColor.background }]} testID='home-search-screen'>
      <AppHeader
        mode='search'
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text}
        title={headerCopy.title ?? ''}
        goBack
        searchQuery={query}
        onChangeSearchQuery={onChangeQuery}
        onSubmitSearchQuery={onSubmitQuery}
        searchPlaceholder={headerCopy.searchPlaceholder}
        searchInputTestID='home-search-input'
      />

      <View style={styles.toolbar}>
        <ListingActionToolbar
          sortLabel={copy.sortButtonLabel}
          filtersLabel={copy.filtersButtonLabel}
          onPressSort={onPressSort}
          onPressFilters={onPressFilters}
          sortActive={sortActive}
          filtersBadgeVisible={filtersBadgeVisible}
          filtersBadgeCount={filterSummaryTags.length}
          showOnMapLabel={showOnMap ? showOnMapLabel : undefined}
          onPressShowOnMap={showOnMap ? onPressShowOnMap : undefined}
          testIDs={{
            sortButton: 'home-search-sort-button',
            filtersButton: 'home-search-filters-button',
            filtersBadge: 'home-search-filters-badge',
            showOnMapButton: 'home-search-show-on-map-button',
          }}
        />
      </View>

      {filterSummaryTags.length > 0 ? (
        <View testID='home-search-filter-summary-container'>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{
            paddingHorizontal: s(16),
            paddingBottom: vs(6),
            maxHeight: vs(32),
            gap: s(8),
          }}>
            {filterSummaryTags.map((tag) => (
              <Animated.View
                key={tag.id}
                style={[
                  styles.filterSummaryWrap,
                  {
                    opacity: getTagAnimation(tag.id),
                    transform: [
                      {
                        scale: getTagAnimation(tag.id).interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.86, 1],
                        }),
                      },
                    ],
                  },
                ]}
                testID='home-search-filter-summary'
              >
                <Typography weight='regular' style={{
                  lineHeight: vs(12),
                  fontSize: ms(12),
                  color: colorsConstants.mainColor.text
                }}>
                  {tag.label}
                </Typography>
                {onRemoveFilterTag ? (
                  <Pressable
                    accessibilityRole='button'
                    onPress={() => onPressRemoveTag(tag.id)}
                    style={styles.filterSummaryRemoveButton}
                    testID={`home-search-filter-summary-remove-${tag.id}`}
                  >
                    <Typography weight='regular' style={styles.filterSummaryRemoveText}>
                      ×
                    </Typography>
                  </Pressable>
                ) : null}
              </Animated.View>
            ))}
          </ScrollView>
        </View>

      ) : null}


      {isInitialState ? (
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.initialEmptyState}
        >
          <View style={styles.initialEmptyState} testID='home-search-initial-empty'>
            <Typography variant='title' weight='semibold' style={styles.emptyTitle}>
              {copy.initialEmptyTitle}
            </Typography>
            <Typography weight='regular' style={[styles.emptySubtitle, { color: colorsConstants.mainColor.text }]}>
              {copy.initialEmptySubtitle}
            </Typography>
          </View>
        </KeyboardAvoidingView>
      ) : showSearchLoading ? (
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.initialEmptyState}
        >
          <View style={styles.initialEmptyState} testID='home-search-results-loading'>
            <ActivityIndicator size='small' color={colorsConstants.mainColor.text} />
          </View>
        </KeyboardAvoidingView>
      ) : showEmptyResults ? (
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.initialEmptyState}
        >
          <View style={styles.initialEmptyState} testID='home-search-results-empty'>
            <Typography variant='title' weight='semibold' style={styles.emptyTitle}>
              {copy.emptyResultsTitle}
            </Typography>
            <Typography weight='regular' style={[styles.emptySubtitle, { color: colorsConstants.mainColor.text }]}>
              {copy.emptyResultsSubtitle}
            </Typography>
          </View>
        </KeyboardAvoidingView>
      ) : (
        <HomeOfferTwoColumnGridList<HomeSectionItem>
          testID='home-search-results-list'
          data={items}
          keyExtractor={keyExtractor}
          numColumns={2}
          contentContainerStyle={styles.listContentFlash}
          columnWrapperStyle={styles.columnWrap}
          onEndReachedThreshold={0.4}
          onEndReached={onEndReached}
          extraData={listExtraData}
          removeClippedSubviews={Platform.OS === 'android'}
          renderItem={renderSearchResult}
          ListFooterComponent={
            <View style={styles.footerWrap}>
              <HomeRecommendationsLoadMore
                visible={items.length > 0 && canLoadMore}
                onPress={onPressLoadMore}
              />
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  toolbar: {
    flexDirection: 'row',
    gap: s(8),
    minHeight: vs(58),
    paddingHorizontal: s(16),
    paddingTop: vs(12),
    paddingBottom: vs(8),
  },
  filterSummaryWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colorsConstants.footerLink.background,
    paddingHorizontal: s(8),
    paddingVertical: vs(4),
    borderRadius: s(12),
    borderWidth: 1,
    borderColor: colorsConstants.footerLink.text,
  },
  filterSummaryRemoveButton: {
    marginLeft: s(6),
    minWidth: s(14),
    minHeight: s(14),
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterSummaryRemoveText: {
    color: colorsConstants.mainColor.text,
    fontSize: ms(14),
    lineHeight: vs(14),
  },
  initialEmptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: s(28),
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: vs(8),
    lineHeight: vs(24),
    fontSize: ms(18),
    color: colorsConstants.mainColor.text,
  },
  emptySubtitle: {
    textAlign: 'center',
    marginTop: vs(8),
    lineHeight: vs(16),
    fontSize: ms(14),
    color: colorsConstants.mainColor.text,
  },
  /** FlashList `ContentStyle`: без `gap`. Для фолбэка `FlatList` см. `columnWrap`. */
  listContentFlash: {
    paddingHorizontal: s(12),
    paddingTop: vs(8),
    paddingBottom: vs(24),
  },
  columnWrap: {
    justifyContent: 'space-between',
  },
  footerWrap: {
    paddingTop: vs(8),
    paddingBottom: vs(16),
  },
});
