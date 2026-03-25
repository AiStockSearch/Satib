import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Typography } from '@/components/Typography';
import { View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { ms, s, vs } from '@/utils/scale';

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
  const scheme = useColorScheme();
  const text = Colors[scheme].text;
  const muted = scheme === 'dark' ? 'hsla(0, 0%, 100%, 0.55)' : 'hsla(0, 0%, 0%, 0.45)';
  const underline = text;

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

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    borderBottomColor: 'hsla(0, 0%, 0%, 0.1)',
    borderBottomWidth: 1,
    marginHorizontal: s(12),
    gap: s(18),
  },
  tab: {

  },
  tabInner: {
    alignItems: 'flex-start',
  },
  underline: {
    marginTop: vs(6),
    height: vs(2),
    width: '100%',
    borderRadius: ms(999),
  },
});

