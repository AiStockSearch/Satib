import React, { memo, useMemo } from 'react';
import { useTheme } from '@shopify/restyle';
import { Pressable, StyleSheet } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { SavedSearchVM } from '../Favorites.types';

export const SavedSearchCard = memo(function SavedSearchCard({
  item,
  onRemove,
  onPress,
}: {
  item: SavedSearchVM;
  onRemove: (query: string) => void;
  onPress: (queryKey: string) => void;
}) {
  const theme = useTheme<AppRestyleTheme>();
  const { colors } = theme;
  const chipBg =
    item.resultBadgeTone === 'success' ? colors.favoritesSavedSearchChipSuccessBg : colors.favoritesSavedSearchChipMutedBg;
  const chipText =
    item.resultBadgeTone === 'success'
      ? colors.favoritesSavedSearchChipSuccessText
      : colors.favoritesSavedSearchChipMutedText;
  const styles = useMemo(() => createStyles(), []);

  const openActions = () => onPress(item.sourceQuery);

  return (
    <View style={[styles.wrap, { borderBottomColor: colors.favoritesRowDivider }]}>
      <View style={styles.queryRow}>
        <Pressable
          accessibilityRole='button'
          style={[styles.queryChip, { borderColor: colors.favoritesRowDivider }]}
          onPress={openActions}
          testID={`saved-search-open-${item.id}`}
        >
          <SymbolView
            name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
            size={s(14)}
            tintColor={colors.favoritesMutedGlyph}
          />
          <Typography variant='caption' weight='regular' style={{ color: colors.foregroundRegular }}>
            {item.query}
          </Typography>
        </Pressable>
        <Pressable
          accessibilityRole='button'
          hitSlop={ms(8)}
          onPress={() => onRemove(item.sourceQuery)}
          testID={`saved-search-remove-${item.id}`}
        >
          <SymbolView
            name={{ ios: 'xmark', android: 'close', web: 'close' }}
            size={s(16)}
            tintColor={colors.favoritesSavedSearchRemoveIcon}
          />
        </Pressable>
      </View>

      <Pressable accessibilityRole='button' onPress={openActions}>
        <Typography variant='caption' weight='regular' style={[styles.meta, { color: colors.favoriteMetaSecondary }]}>
          {item.categoryLabel} <Typography variant='caption' weight='medium'>{item.categoryPath}</Typography>
        </Typography>

        <Typography variant='caption' weight='regular' style={[styles.meta, { color: colors.favoriteMetaSecondary }]}>
          {item.sortByLabel} <Typography variant='caption' weight='medium'>{item.sortLabel}</Typography>
        </Typography>

        <View style={[styles.badge, { backgroundColor: chipBg }]}>
          <Typography variant='caption' weight='regular' style={{ color: chipText }}>
            {item.resultBadgeText}
          </Typography>
        </View>

        <View style={styles.emailRow}>
          <SymbolView
            name={{
              ios: item.emailEnabled ? 'checkmark.square.fill' : 'square',
              android: item.emailEnabled ? 'check_box' : 'check_box_outline_blank',
              web: item.emailEnabled ? 'check_box' : 'check_box_outline_blank',
            }}
            size={s(16)}
            tintColor={colors.favoritesSavedSearchEmailIcon}
          />
          <Typography variant='caption' weight='regular' style={{ color: colors.foregroundRegular }}>
            {item.emailNotifyLabel}
          </Typography>
        </View>
      </Pressable>
    </View>
  );
});

function createStyles() {
  return StyleSheet.create({
    wrap: {
      paddingVertical: vs(14),
      borderBottomWidth: StyleSheet.hairlineWidth,
    },
    queryRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: vs(8),
    },
    queryChip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(8),
      paddingVertical: vs(6),
      paddingHorizontal: s(10),
      borderRadius: ms(10),
      borderWidth: StyleSheet.hairlineWidth,
    },
    meta: {
      marginBottom: vs(4),
    },
    badge: {
      alignSelf: 'flex-start',
      paddingHorizontal: s(10),
      paddingVertical: vs(4),
      borderRadius: ms(8),
      marginTop: vs(4),
      marginBottom: vs(8),
    },
    emailRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(8),
    },
  });
}
