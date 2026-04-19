import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';
import type { FavoritesTabKey } from '../Favorites.types';

export const FavoritesTabs = memo(function FavoritesTabs({
  tabs,
  activeTab,
  onSelectTab,
}: {
  tabs: Array<{ key: FavoritesTabKey; label: string; count: number }>;
  activeTab: FavoritesTabKey;
  onSelectTab: (key: FavoritesTabKey) => void;
}) {
  const theme = useTheme<AppRestyleTheme>();
  const text = colorsConstants.mainColor.text;
  const muted = colorsConstants.footerLink.text;
  const underline = text;
  const styles = useMemo(
    () =>
      StyleSheet.create({
        wrap: {
          flexDirection: 'row',
          borderBottomColor: colorsConstants.footerLink.background,
          borderBottomWidth: 1,
          marginHorizontal: s(12),
          gap: s(18),
          marginBottom: vs(10),
          backgroundColor: 'transparent',
        },
        tab: {},
        tabInner: {
          alignItems: 'flex-start',
          backgroundColor: 'transparent',
        },
        underline: {
          marginTop: vs(6),
          height: vs(2),
          width: '100%',
          borderRadius: ms(999),
        },
      }),
    [theme]
  );

  return (
    <View style={styles.wrap}>
      {tabs.map((t) => {
        const selected = t.key === activeTab;
        return (
          <Pressable
            key={t.key}
            accessibilityRole='button'
            onPress={() => onSelectTab(t.key)}
            style={styles.tab}
            testID={`favorites-tab-${t.key}`}
          >
            {({ pressed }) => (
              <View style={styles.tabInner}>
                <Typography
                  variant='caption'
                  weight={selected ? 'semibold' : 'regular'}
                  style={{
                    color: selected ? text : muted,
                    opacity: pressed ? 0.7 : 1,
                    fontSize: vs(12),
                    lineHeight: vs(16),
                  }}
                >
                  {t.label} ({t.count})
                </Typography>
                <View
                  style={[
                    styles.underline,
                    { backgroundColor: selected ? underline : 'transparent' },
                  ]}
                />
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
});

