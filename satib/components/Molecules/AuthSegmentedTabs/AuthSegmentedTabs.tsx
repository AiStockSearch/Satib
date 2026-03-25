import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { Typography } from '@/components/Typography';
import type { AuthSegmentedTabsProps } from './AuthSegmentedTabs.types';

export const AuthSegmentedTabs = memo(function AuthSegmentedTabs({
  activeId,
  leftLabel,
  rightLabel,
  onChange,
  testIDPrefix = 'auth-tabs',
}: AuthSegmentedTabsProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        row: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: vs(26),
          width: '100%',
        },
        tab: {
          flex: 1,
          height: vs(36),
          borderRadius: ms(10),
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'transparent',
        },
        tabActive: {
          backgroundColor: colors.buttonBackgroundPlain,
        },
        leftTab: { marginRight: s(10) },
        text: { color: colors.foregroundRegular },
        textInactive: { opacity: 0.65 },
      }),
    [colors]
  );

  return (
    <View style={styles.row} testID={`${testIDPrefix}.root`}>
      <Pressable
        testID={`${testIDPrefix}.login`}
        accessibilityRole='button'
        style={[styles.tab, styles.leftTab, activeId === 'login' ? styles.tabActive : undefined]}
        onPress={() => onChange('login')}
      >
        <Typography variant='span' weight='semibold' style={[styles.text, activeId !== 'login' ? styles.textInactive : undefined]}>
          {leftLabel}
        </Typography>
      </Pressable>

      <Pressable
        testID={`${testIDPrefix}.register`}
        accessibilityRole='button'
        style={[styles.tab, activeId === 'register' ? styles.tabActive : undefined]}
        onPress={() => onChange('register')}
      >
        <Typography variant='span' weight='semibold' style={[styles.text, activeId !== 'register' ? styles.textInactive : undefined]}>
          {rightLabel}
        </Typography>
      </Pressable>
    </View>
  );
});

