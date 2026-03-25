import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';

import type { SettingsDescriptionTextProps } from './SettingsDescriptionText.types';

export const SettingsDescriptionText = memo(function SettingsDescriptionText({
  text,
  testID,
  variant = 't',
  weight = 'light',
  color = 'hsla(0, 0%, 0%, 0.45)',
  style,
}: SettingsDescriptionTextProps) {
  return (
    <View testID={testID}>
      <Typography variant={variant} weight={weight} style={[styles.text, { color }, style]}>
        {text}
      </Typography>
    </View>
  );
});

const styles = StyleSheet.create({
  text: {
    // Intentionally empty; color is passed from props.
  },
});

