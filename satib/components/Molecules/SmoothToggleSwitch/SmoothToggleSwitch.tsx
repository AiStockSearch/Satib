import React, { memo, useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { ms, s } from '@/utils/scale';

import type { SmoothToggleSwitchProps } from './SmoothToggleSwitch.types';

const TRACK_WIDTH = s(36);
const TRACK_HEIGHT = s(22);
const TRACK_PADDING = s(3);
const THUMB_SIZE = s(16);
const ACTIVE_COLOR = '#66c17c';
const INACTIVE_COLOR = '#d7d8da';
const ANIMATION_DURATION = 180;
const MAX_TRANSLATE_X = TRACK_WIDTH - THUMB_SIZE - TRACK_PADDING * 2;

export const SmoothToggleSwitch = memo(function SmoothToggleSwitch({
  value,
  onValueChange,
  testID,
  disabled = false,
}: SmoothToggleSwitchProps) {
  const progress = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(value ? 1 : 0, { duration: ANIMATION_DURATION });
  }, [progress, value]);

  const animatedTrackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(progress.value, [0, 1], [INACTIVE_COLOR, ACTIVE_COLOR]),
  }));

  const animatedThumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: progress.value * MAX_TRANSLATE_X }],
  }));

  return (
    <Pressable
      testID={testID}
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      onPress={() => onValueChange(!value)}
      disabled={disabled}
      style={[styles.pressable, disabled && styles.disabled]}
    >
      <Animated.View style={[styles.track, animatedTrackStyle]}>
        <Animated.View style={[styles.thumb, animatedThumbStyle]} />
      </Animated.View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  pressable: {
    alignSelf: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  track: {
    width: TRACK_WIDTH,
    height: TRACK_HEIGHT,
    borderRadius: ms(999),
    paddingHorizontal: TRACK_PADDING,
    justifyContent: 'center',
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: '#ffffff',
  },
});
