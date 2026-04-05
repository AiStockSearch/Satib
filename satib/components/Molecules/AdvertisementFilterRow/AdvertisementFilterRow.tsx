import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { SymbolView } from 'expo-symbols';

import type { AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';

import type { AdvertisementFilterRowProps } from './AdvertisementFilterRow.types';

function createAdvertisementFilterRowStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    filterRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: s(16),
      marginTop: 6,
      marginBottom: 12,
    },
    filterLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    filterText: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.advertisementHeaderTitle,
    },
    searchButton: {
      width: s(44),
      height: s(44),
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.advertisementFilterSurface,
      borderWidth: 1,
      borderColor: colors.advertisementFilterHairlineBorder,
    },
  });
}

export const AdvertisementFilterRow = memo(function AdvertisementFilterRow({
  filterLabel,
  onPressFilter,
  onPressSearch,
}: AdvertisementFilterRowProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createAdvertisementFilterRowStyles(theme.colors), [theme.colors]);
  const iconMuted = theme.colors.advertisementHeaderIconSecondary;

  return (
    <View style={styles.filterRow} testID='advertisement-filter'>
      <Pressable
        accessibilityRole='button'
        onPress={onPressFilter}
        style={styles.filterLeft}
        testID='advertisement-filter-left'
      >
        <Text style={styles.filterText}>{filterLabel}</Text>
        <SymbolView
          name={
            { ios: 'chevron.down', android: 'chevron_down', web: 'chevron_down' } as unknown as React.ComponentProps<
              typeof SymbolView
            >['name']
          }
          size={16}
          tintColor={iconMuted}
        />
      </Pressable>

      <Pressable
        accessibilityRole='button'
        testID='advertisement-search'
        onPress={onPressSearch}
        style={styles.searchButton}
      >
        <SymbolView name='magnifyingglass' size={18} tintColor={iconMuted} />
      </Pressable>
    </View>
  );
});
