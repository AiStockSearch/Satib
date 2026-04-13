import React, { memo } from 'react';
import { useTheme } from '@shopify/restyle';
import { StyleSheet } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { AppEmptyState } from '@/components/Molecules/AppEmptyState';
import type { AppRestyleTheme } from '@/theme';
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
  const theme = useTheme<AppRestyleTheme>();
  return (
    <AppEmptyState
      testID='favorites-empty'
      title={title}
      subtitle={subtitle}
      icon={icon}
      containerStyle={[styles.wrap, { backgroundColor: theme.colors.backgroundSurface }]}
    />
  );
});

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    paddingHorizontal: s(24),
  },
});

