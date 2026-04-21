import { CtaButton } from '@/components/Molecules/CtaButton';
import { HomeOfferCardGrid } from '@/components/Molecules/HomeOfferCard';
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
import { SvgXml } from 'react-native-svg';

const sortSvg = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.16663 6.66654L6.07737 4.7558C6.40281 4.43036 6.93044 4.43036 7.25588 4.7558L9.16663 6.66654M6.66662 4.99987L6.66663 14.9999M11.6666 14.1665L13.5774 16.0773C13.9028 16.4027 14.4304 16.4027 14.7559 16.0773L16.6666 14.1665M14.1666 15.8332V5.83321" stroke="#111111" stroke-width="1.25" stroke-linecap="round"/>
</svg>
`;

const filterSvg = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.5 5.83594L9.16663 5.83594" stroke="#111111" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="1.66667" cy="1.66667" r="1.66667" transform="matrix(-1 0 0 1 5.83337 4.16797)" stroke="#111111" stroke-width="1.25"/>
<path d="M2.50004 14.168L10.8334 14.168" stroke="#111111" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="15.8333" cy="14.1667" r="1.66667" stroke="#111111" stroke-width="1.25"/>
</svg>
`;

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
  onRemoveFilterTag,
  sortActive,
  items,
  isInitialState,
  isSearchPending = false,
  hasCompletedSearchCycle = false,
  onPressItem,
  recommendationsFavorite,
  onEndReached,
  isFetchingNextPage = false,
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
        <View style={{ position: 'relative', width: '50%' }}>
          <CtaButton
            label={copy.sortButtonLabel}
            size='m'
            variant='tertiarySolid'
            leftSlot={
              <SvgXml xml={sortSvg} width={vs(16)} height={vs(16)} />
            }
            onPress={onPressSort}
            testID='home-search-sort-button'
          />
          {sortActive ? <View style={[styles.sortActiveDot, { backgroundColor: colorsConstants.dangerPrimary.text }]} /> : null}
        </View>

        <View style={{ position: 'relative', width: '50%' }}>

          <CtaButton
            label={copy.filtersButtonLabel}
            size='m'
            variant='neutralSolid'
            leftSlot={
              <SvgXml xml={filterSvg} width={vs(16)} height={vs(16)} />
            }
            onPress={onPressFilters}
            testID='home-search-filters-button'
          />
          {filterSummaryTags.length > 0 ? (
            <View
              style={[styles.filtersActiveDot, { backgroundColor: colorsConstants.dangerPrimary.text }]}
              testID='home-search-filters-badge'
            >
              <Typography weight='bold' style={{
                lineHeight: vs(12),
                fontSize: ms(12),
                color: 'white'
              }}>
                {filterSummaryTags.length}
              </Typography>
            </View>
          ) : null}
        </View>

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
  sortButtonWrap: {
    position: 'relative',
    flex: 1,
  },
  filtersButtonWrap: {
    position: 'relative',
    flex: 1,
  },
  sortActiveDot: {
    position: 'absolute',
    width: s(8),
    height: s(8),
    borderRadius: s(4),
    top: -s(2),
    right: -s(2),
  },
  filtersActiveDot: {
    position: 'absolute',
    minHeight: s(20),
    minWidth: s(20),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(5),
    paddingVertical: vs(2),
    borderRadius: s(40),
    top: -s(4),
    right: -s(4),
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
});
