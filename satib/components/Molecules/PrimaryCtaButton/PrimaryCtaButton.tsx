import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type PrimaryCtaButtonProps = {
  label: string;
  onPress: () => void;
  testID?: string;
  disabled?: boolean;
  loading?: boolean;
  palette?: 'blue' | 'red' | 'green' | 'grey';
};

export function PrimaryCtaButton({
  label,
  onPress,
  testID = 'primary-cta-button',
  disabled = false,
  loading = false,
  palette = 'blue',
}: PrimaryCtaButtonProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  const isDisabled = disabled || loading;

  const colorCatalog = React.useMemo(() => {
    const blue = { bg: colors.authStubCtaBg, label: '#fff' };
    const red = { bg: colors.modalButtonDestructiveBg, label: colors.modalButtonDestructiveLabel };
    const green = { bg: colors.advertisementPromoteCtaBg, label: colors.advertisementPromoteCtaLabel };
    const grey = { bg: colors.buttonBackgroundPlain, label: colors.foregroundRegular };

    switch (palette) {
      case 'red':
        return red;
      case 'green':
        return green;
      case 'grey':
        return grey;
      case 'blue':
      default:
        return blue;
    }
  }, [colors, palette]);

  const backgroundColor = colorCatalog.bg;
  const labelColor = colorCatalog.label;

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor },
        isDisabled ? styles.disabled : undefined,
        pressed && !isDisabled ? styles.pressed : undefined,
      ]}
      testID={testID}
    >
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator testID={`${testID}.loader`} color={labelColor} />
        ) : (
          <View style={styles.loaderPlaceholder} />
        )}

        <Typography
          weight='semibold'
          style={[styles.buttonText, { color: labelColor }, loading ? styles.loadingText : undefined]}
          numberOfLines={1}
        >
          {label}
        </Typography>

        {/* balance loader placeholder */}
        <View style={styles.loaderPlaceholder} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: vs(38),
    paddingHorizontal: s(20),
    borderRadius: ms(8),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: vs(2),
  },
  disabled: {
    opacity: 0.6,
  },
  pressed: {
    opacity: 0.88,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(10),
  },
  loaderPlaceholder: {
    width: s(18),
    height: s(18),
  },
  buttonText: {
    fontSize: ms(14),
    lineHeight: ms(16),
    fontFamily: 'Inter-SemiBold',
  },
  loadingText: {
    opacity: 0.9,
  },
});
