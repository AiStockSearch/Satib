import React, { memo } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';

import { ms } from '@/utils/scale';

export type AppHeaderShellProps = {
  children: React.ReactNode;
  paddingTop: number;
  borderBottomColor: string;
  backgroundColor?: string;
  testID?: string;
};

export const AppHeaderShell = memo(function AppHeaderShell({
  children,
  paddingTop,
  borderBottomColor,
  backgroundColor,
  testID,
}: AppHeaderShellProps) {
  return (
    <Animated.View
      entering={FadeInDown.duration(ms(180))}
      exiting={FadeOutUp.duration(ms(160))}
      style={[
        styles.root,
        {
          paddingTop,
          borderBottomColor,
          ...(backgroundColor != null ? { backgroundColor } : null),
        },
      ]}
      testID={testID}
    >
      {children}
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  root: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
