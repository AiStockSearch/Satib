import { Typography } from '@/components/Typography';
import React from 'react';
import { ActivityIndicator, StyleSheet, useWindowDimensions, View } from 'react-native';
import { vs } from '@/utils/scale';
import { useTheme } from '@shopify/restyle';
import { AppRestyleTheme } from '@/theme';
import Animated, { FadeInDown } from 'react-native-reanimated';

type HomeInitialLoadingStateProps = {
  title: string;
  subtitle: string;
  subtitleColor: string;
};

export function HomeInitialLoadingState({
  title,
  subtitle,
  subtitleColor,
}: HomeInitialLoadingStateProps) {
  const { colors } = useTheme<AppRestyleTheme>();
  const { width } = useWindowDimensions();
  const textWidth = Math.round(width * 0.75);
  return (
    <View style={styles.loaderWrap} testID='home-loading-state'>
      <Animated.View entering={FadeInDown.duration(320)}>
        <Typography
          variant='t'
          weight='bold'
          style={[styles.title, { width: textWidth }]}
        >
          {title}
        </Typography>
        <Typography
          variant='span'
          weight='light'
          style={[styles.subtitle, { width: textWidth, color: subtitleColor }]}
        >
          {subtitle}
        </Typography>
        <View style={styles.indicatorWrap}>
          <ActivityIndicator size='large' color={colors.foregroundRegular} />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  loaderWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: vs(24),
    flex: 1,
  },
  title: {
    marginBottom: vs(10),
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
  },
  indicatorWrap: {
    marginTop: vs(16),
  },
});
