import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { vs } from '@/utils/scale';
import { CtaButton } from '../CtaButton';
import type { AuthSegmentedTabsProps } from './AuthSegmentedTabs.types';

export const AuthSegmentedTabs = memo(function AuthSegmentedTabs({
  activeId,
  leftLabel,
  rightLabel,
  onChange,
  testIDPrefix = 'auth-tabs',
}: AuthSegmentedTabsProps) {
  const styles = useMemo(
    () =>
      StyleSheet.create({
        row: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: vs(26),
          width: '100%',
        },
      }),
    []
  );

  return (
    <View style={styles.row} testID={`${testIDPrefix}.root`}>
      <CtaButton
        testID={`${testIDPrefix}.login`}
        label={leftLabel}
        flex
        onPress={() => onChange('login')}
        variant={activeId !== 'login'?'secondary':'whiteSolid'}
        size='s'
      />

      <CtaButton
        testID={`${testIDPrefix}.register`}
        label={rightLabel}
        flex
        onPress={() => onChange('register')}
        variant={activeId === 'login'?'secondary':'whiteSolid'}
        size='s'
      />
    </View>
  );
});

