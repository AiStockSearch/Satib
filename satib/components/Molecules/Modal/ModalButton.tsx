import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { ModalButtonProps, ModalButtonSize, ModalButtonVariant } from './types';

const HEIGHT_BY_SIZE: Record<ModalButtonSize, number> = {
  sm: vs(38),
  md: vs(40),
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
  const theme = useTheme<AppRestyleTheme>();
  const variantStyles = React.useMemo(() => {
    const { colors } = theme;
    const container: Record<ModalButtonVariant, object> = {
      primary: { backgroundColor: colors.modalButtonPrimaryBg },
      secondary: { backgroundColor: colors.modalButtonSecondaryBg },
      destructive: { backgroundColor: colors.modalButtonDestructiveBg },
      ghost: { backgroundColor: 'transparent' },
    };
    const text: Record<ModalButtonVariant, object> = {
      primary: { color: colors.modalButtonPrimaryLabel },
      secondary: { color: colors.modalButtonSecondaryLabel },
      destructive: { color: colors.modalButtonDestructiveLabel },
      ghost: { color: colors.modalButtonGhostLabel },
    };
    return { container, text };
  }, [theme]);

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
        variantStyles.container[variant],
        disabled ? styles.disabled : null,
      ]}
    >
      <Typography
        variant='button'
        weight={variant === 'primary' ? 'bold' : 'medium'}
        family='inter'
        style={[styles.label, variantStyles.text[variant]]}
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
