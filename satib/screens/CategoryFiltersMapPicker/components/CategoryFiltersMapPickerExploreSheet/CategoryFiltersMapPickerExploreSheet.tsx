import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import type { MapPickerMockListing } from '../../data/mapPickerMockListings';
import { categoryFiltersMapPickerExploreSheetStyles as styles } from './CategoryFiltersMapPickerExploreSheet.styles';
import type { CategoryFiltersMapPickerExploreSheetProps } from './CategoryFiltersMapPickerExploreSheet.types';

function ListingCard({
  item,
  expanded,
  expandHint,
  onToggle,
  themedStyles,
}: {
  item: MapPickerMockListing;
  expanded: boolean;
  expandHint: string;
  onToggle: () => void;
  themedStyles: ReturnType<typeof StyleSheet.create>;
}) {
  return (
    <Pressable
      accessibilityRole='button'
      testID={`category-map-picker-explore-item-${item.id}`}
      style={[styles.card, themedStyles.card]}
      onPress={onToggle}
    >
      <Typography variant='body' weight='semibold' style={[styles.cardTitle, themedStyles.cardTitle]}>
        {item.title}
      </Typography>
      <Typography variant='body' weight='semibold' style={[styles.cardPrice, themedStyles.cardPrice]}>
        {item.priceLabel}
      </Typography>
      {expanded ? (
        <Typography variant='caption' style={[styles.cardMeta, themedStyles.cardMeta]}>
          {item.address}
        </Typography>
      ) : (
        <Typography variant='caption' style={[styles.chevronHint, themedStyles.chevronHint]}>
          {expandHint}
        </Typography>
      )}
    </Pressable>
  );
}

export const CategoryFiltersMapPickerExploreSheet = memo(function CategoryFiltersMapPickerExploreSheet({
  presentation,
  visible = false,
  onRequestClose,
  title,
  expandHint,
  searchPlaceholder,
  searchQuery,
  onChangeSearchQuery,
  listings,
  expandedId,
  onToggleExpanded,
}: CategoryFiltersMapPickerExploreSheetProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        modalBackdrop: {
          backgroundColor: colors.mapPickerChromeBackdrop,
        },
        modalSheetWrap: {
          backgroundColor: colors.mapPickerChromeSurface,
          borderColor: colors.mapPickerChromeBorder,
        },
        sheet: {
          backgroundColor: colors.mapPickerChromeSurface,
          borderColor: colors.mapPickerChromeBorder,
        },
        handle: {
          backgroundColor: colors.mapPickerChromeBorder,
        },
        title: {
          color: colors.mapPickerTextSecondary,
        },
        search: {
          borderColor: colors.mapPickerChromeBorder,
          color: colors.mapPickerTextPrimary,
          backgroundColor: colors.mapPickerChromeSurface,
        },
        card: {
          backgroundColor: colors.backgroundSubdued,
          borderColor: colors.mapPickerChromeBorderSubtle,
        },
        cardTitle: {
          color: colors.mapPickerTextPrimary,
        },
        cardPrice: {
          color: colors.mapPickerAccentPrimary,
        },
        cardMeta: {
          color: colors.mapPickerTextMuted,
        },
        chevronHint: {
          color: colors.mapPickerTextMuted,
        },
      }),
    [colors]
  );

  const body = (
    <>
      <View style={[styles.handle, themed.handle]} />
      <Typography variant='body' weight='semibold' style={[styles.title, themed.title]}>
        {title}
      </Typography>
      <TextInput
        testID='category-map-picker-explore-search'
        value={searchQuery}
        onChangeText={onChangeSearchQuery}
        placeholder={searchPlaceholder}
        placeholderTextColor={colors.mapPickerTextMuted}
        style={[styles.search, themed.search]}
      />
      <FlatList
        style={presentation === 'modal' ? styles.listModal : styles.list}
        data={listings}
        keyExtractor={(x) => x.id}
        keyboardShouldPersistTaps='handled'
        renderItem={({ item }) => (
          <ListingCard
            item={item}
            expanded={expandedId === item.id}
            expandHint={expandHint}
            themedStyles={themed}
            onToggle={() => onToggleExpanded(item.id)}
          />
        )}
      />
    </>
  );

  if (presentation === 'modal') {
    return (
      <Modal
        visible={visible}
        animationType='slide'
        transparent
        onRequestClose={onRequestClose}
        testID='category-map-picker-explore-modal'
      >
            <View style={styles.modalRoot}>
          <Pressable
            accessibilityRole='button'
            testID='category-map-picker-explore-backdrop'
            style={[styles.modalBackdrop, themed.modalBackdrop]}
            onPress={onRequestClose}
          />
          <View style={[styles.modalSheetWrap, themed.modalSheetWrap]} testID='category-map-picker-explore-sheet'>
            {body}
          </View>
        </View>
      </Modal>
    );
  }

  return (
    <View style={[styles.sheet, themed.sheet]} testID='category-map-picker-explore-sheet'>
      {body}
    </View>
  );
});
