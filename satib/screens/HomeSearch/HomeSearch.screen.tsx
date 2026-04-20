import { useTheme } from '@shopify/restyle';
import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { HomeOfferCardGrid } from '@/components/Molecules/HomeOfferCard';
import { Typography } from '@/components/Typography';
import { homeSectionRowKey } from '@/screens/Home/Home.types';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { AppHeader } from '@/wrapper/AppHeader';
import { SvgXml } from 'react-native-svg';
import { colors as colorsConstants } from '@/constants/Colors';

const sortSvg = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.16663 6.66654L6.07737 4.7558C6.40281 4.43036 6.93044 4.43036 7.25588 4.7558L9.16663 6.66654M6.66662 4.99987L6.66663 14.9999M11.6666 14.1665L13.5774 16.0773C13.9028 16.4027 14.4304 16.4027 14.7559 16.0773L16.6666 14.1665M14.1666 15.8332V5.83321" stroke="#45484B" stroke-width="1.25" stroke-linecap="round"/>
</svg>
`;

const filterSvg = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.5 5.83594L9.16663 5.83594" stroke="white" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="1.66667" cy="1.66667" r="1.66667" transform="matrix(-1 0 0 1 5.83337 4.16797)" stroke="white" stroke-width="1.25"/>
<path d="M2.50004 14.168L10.8334 14.168" stroke="white" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="15.8333" cy="14.1667" r="1.66667" stroke="white" stroke-width="1.25"/>
</svg>
`;

import type { HomeSearchViewProps } from './HomeSearch.types';

export function HomeSearchView({
  headerCopy,
  copy,
  filterSummaryLine,
  query,
  onChangeQuery,
  onSubmitQuery,
  onPressSort,
  onPressFilters,
  sortActive,
  items,
  isInitialState,
  isSearchPending = false,
  hasCompletedSearchCycle = false,
  onPressItem,
  onEndReached,
  isFetchingNextPage = false,
}: HomeSearchViewProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const showEmptyResults = !isInitialState && !isSearchPending && hasCompletedSearchCycle && items.length === 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundSurface }]} testID='home-search-screen'>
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
        <View style={styles.sortButtonWrap}>
          <CtaButton
            label={copy.sortButtonLabel}
            size='s'
            flex
            variant='tertiarySolid'
            leftSlot={
              <SvgXml xml={sortSvg} width={vs(16)} height={vs(16)} />
            }
            onPress={onPressSort}
            testID='home-search-sort-button'
          />
          {sortActive ? <View style={[styles.sortActiveDot, { backgroundColor: colors.figmaSystemDangerPressedBg }]} /> : null}
        </View>

        <CtaButton
          label={copy.filtersButtonLabel}
          size='s'
          flex
          variant='neutralSolid'
          leftSlot={
          <SvgXml xml={filterSvg} width={vs(16)} height={vs(16)} />
        }
          onPress={onPressFilters}
          testID='home-search-filters-button'
        />
      </View>

      {filterSummaryLine ? (
        <View style={styles.filterSummaryWrap} testID='home-search-filter-summary'>
          <Typography variant='caption' weight='regular' style={{ color: colors.foregroundSubdued }}>
            {filterSummaryLine}
          </Typography>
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
          <Typography  weight='regular' style={[styles.emptySubtitle, { color: colors.foregroundContrasting }]}>
            {copy.initialEmptySubtitle}
          </Typography>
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
          <Typography  weight='regular' style={[styles.emptySubtitle, { color: colors.foregroundSubdued }]}>
            {copy.emptyResultsSubtitle}
          </Typography>
        </View>
        </KeyboardAvoidingView>
      ) : (
        <FlatList
          testID='home-search-results-list'
          data={items}
          keyExtractor={homeSectionRowKey}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrap}
          onEndReachedThreshold={0.4}
          onEndReached={onEndReached}
          extraData={isFetchingNextPage}
          renderItem={({ item }) => (
            <HomeOfferCardGrid
              item={item}
              onPress={() => onPressItem(item)}
              testID={`home-search-item-${homeSectionRowKey(item)}`}
            />
          )}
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
    paddingHorizontal: s(16),
    paddingTop: vs(12),
    paddingBottom: vs(8),
  },
  filterSummaryWrap: {
    paddingHorizontal: s(16),
    paddingBottom: vs(6),
  },
  sortButtonWrap: {
    position: 'relative',
  },
  sortActiveDot: {
    position: 'absolute',
    width: s(8),
    height: s(8),
    borderRadius: s(4),
    top: -s(2),
    right: -s(2),
  },
  initialEmptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: s(28),
  },
  emptyTitle: {
    textAlign: 'center',
  },
  emptySubtitle: {
    textAlign: 'center',
    marginTop: vs(8),
  },
  listContent: {
    paddingHorizontal: s(12),
    paddingTop: vs(8),
    paddingBottom: vs(24),
    gap: vs(16),
  },
  columnWrap: {
    justifyContent: 'space-between',
  },
});
