import { SymbolView } from 'expo-symbols';
import React, { memo } from 'react';
import { StyleSheet } from 'react-native';

import { AppEmptyState } from '@/components/Molecules/AppEmptyState';
import { colors as colorsConstants } from '@/constants/Colors';
import { s } from '@/utils/scale';

export const FavoritesEmptyState = memo(function FavoritesEmptyState({
  title,
  subtitle,
  icon,
}: {
  title: string;
  subtitle: string;
  icon: React.ComponentProps<typeof SymbolView>['name'];
}) {
  return (
    <AppEmptyState
      testID='favorites-empty'
      title={title}
      subtitle={subtitle}
      icon={icon}
      containerStyle={[styles.wrap, { backgroundColor: colorsConstants.mainColor.background }]}
    />
  );
});

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    paddingHorizontal: s(24),
  },
});

