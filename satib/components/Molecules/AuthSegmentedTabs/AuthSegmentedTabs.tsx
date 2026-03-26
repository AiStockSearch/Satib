import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { CtaButton } from '../CtaButton';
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
      <CtaButton
        testID={`${testIDPrefix}.login`}
        label={leftLabel}
        onPress={() => onChange('login')}
        variant={activeId !== 'login'?'secondary':'whiteSolid'}
        size='m'
      />

      <CtaButton
        testID={`${testIDPrefix}.register`}
        label={rightLabel}
        onPress={() => onChange('register')}
        variant={activeId === 'login'?'secondary':'whiteSolid'}
        size='m'
      />
    </View>
  );
});

