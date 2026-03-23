import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import type { ModalButtonProps, ModalButtonSize, ModalButtonVariant } from './types';

const HEIGHT_BY_SIZE: Record<ModalButtonSize, number> = {
  sm: vs(38),
  md: vs(40),
};

const CONTAINER_BY_VARIANT: Record<ModalButtonVariant, object> = {
  primary: { backgroundColor: '#2c2d34' },
  secondary: { backgroundColor: '#ededed' },
  destructive: { backgroundColor: '#f04444' },
  ghost: { backgroundColor: 'transparent' },
};

const TEXT_BY_VARIANT: Record<ModalButtonVariant, object> = {
  primary: { color: '#ffffff' },
  secondary: { color: '#2c2d34' },
  destructive: { color: '#ffffff' },
  ghost: { color: '#2c2d34' },
};

export function ModalButton({
  label,
  onPress,
  disabled = false,
  size = 'md',
  variant = 'primary',
  fullWidth = true,
  testID,
}: ModalButtonProps) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole='button'
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.base,
        { minHeight: HEIGHT_BY_SIZE[size] },
        fullWidth ? styles.fullWidth : null,
        CONTAINER_BY_VARIANT[variant],
        disabled ? styles.disabled : null,
      ]}
    >
      <Typography
        variant='button'
        weight={variant === 'primary' ? 'bold' : 'medium'}
        family='inter'
        style={[styles.label, TEXT_BY_VARIANT[variant]]}
        numberOfLines={1}
      >
        {label}
      </Typography>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: ms(10),
    paddingHorizontal: s(14),
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.55,
  },
  label: {
    fontSize: ms(14),
  },
});
