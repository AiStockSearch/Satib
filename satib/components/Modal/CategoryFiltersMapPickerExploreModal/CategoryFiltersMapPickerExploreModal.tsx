import { useLingui } from '@lingui/react';
import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ModalWrapper } from '@/wrapper/Modal';

import type { MapPickerListing } from '@/screens/CategoryFiltersMapPicker/data/mapPickerListings';
import { categoryFiltersMapPickerExploreModalStyles as styles } from './CategoryFiltersMapPickerExploreModal.styles';
import type { CategoryFiltersMapPickerExploreModalProps } from './CategoryFiltersMapPickerExploreModal.types';

function ListingCard({
  item,
  expanded,
  expandHint,
  onToggle,
  themedStyles,
}: {
  item: MapPickerListing;
  expanded: boolean;
  expandHint: string;
  onToggle: () => void;
  themedStyles: ReturnType<typeof StyleSheet.create>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      testID={`category-map-picker-explore-item-${item.id}`}
      style={[styles.card, themedStyles.card]}
      onPress={onToggle}
    >
      <Typography variant="body" weight="semibold" style={[styles.cardTitle, themedStyles.cardTitle]}>
        {item.title}
      </Typography>
      <Typography variant="body" weight="semibold" style={[styles.cardPrice, themedStyles.cardPrice]}>
        {item.priceLabel}
      </Typography>
      {expanded ? (
        <Typography variant="caption" style={[styles.cardMeta, themedStyles.cardMeta]}>
          {item.address}
        </Typography>
      ) : (
        <Typography variant="caption" style={[styles.chevronHint, themedStyles.chevronHint]}>
          {expandHint}
        </Typography>
      )}
    </Pressable>
  );
}

export const CategoryFiltersMapPickerExploreModal = memo(function CategoryFiltersMapPickerExploreModal({
  visible,
  onClose,
  title,
  expandHint,
  searchPlaceholder,
  searchQuery,
  onChangeSearchQuery,
  listings,
  expandedId,
  onToggleExpanded,
}: CategoryFiltersMapPickerExploreModalProps) {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const staticLocalStyles = useMemo(
    () =>
      StyleSheet.create({
        content: {
          width: '100%',
          height: '100%',
        },
      }),
    [],
  );
  const themed = useMemo(
    () =>
      StyleSheet.create({
        sheetWrap: {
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
    [colors],
  );

  return (
    <ModalWrapper
      visible={visible}
      bottomSheet
      onClose={onClose}
      backgroundColor={colors.mapPickerChromeSurface}
    >
      <View style={staticLocalStyles.content}>
        <View style={[styles.handle, themed.handle]} />
        <Typography variant="body" weight="semibold" style={[styles.title, themed.title]}>
          {title}
        </Typography>
        <TextInput
          testID="category-map-picker-explore-search"
          value={searchQuery}
          onChangeText={onChangeSearchQuery}
          placeholder={searchPlaceholder}
          placeholderTextColor={colors.mapPickerTextMuted}
          style={[styles.search, themed.search]}
        />
        <FlatList
          style={styles.list}
          data={listings}
          extraData={i18n.locale}
          keyExtractor={(x) => x.id}
          keyboardShouldPersistTaps="handled"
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
      </View>
    </ModalWrapper>
  );
});

