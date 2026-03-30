import React, { memo } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';

import { ms } from '@/utils/scale';

export type AppHeaderShellProps = {
  children: React.ReactNode;
  paddingTop: number;
  testID?: string;
  borderWidth?: number;
  borderColor?: string;
  borderStyle?: 'solid' | 'dashed' | 'dotted';
  backgroundColor?: string;
};

export const AppHeaderShell = memo(function AppHeaderShell({
  children,
  paddingTop,
  testID,
  borderWidth = 0,
  borderColor = 'transparent',
  borderStyle = 'solid',
  backgroundColor = 'transparent',
}: AppHeaderShellProps) {
  return (
    <Animated.View
      entering={FadeInDown.duration(ms(180))}
      exiting={FadeOutUp.duration(ms(160))}
      style={[
        styles.root,
        {
          paddingTop,
          borderWidth,
          borderColor,
          borderStyle,
          backgroundColor,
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
