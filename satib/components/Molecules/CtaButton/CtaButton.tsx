import React, { useMemo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { CtaButtonProps, CtaButtonSize } from './CtaButton.types';
import { getCtaButtonColors } from './ctaButtonCatalog';

const DEFAULT_TEST_ID = 'cta-button';

function getSizeTokens(size: CtaButtonSize) {
  switch (size) {
    case 's':
      return {
        height: vs(34),
        paddingHorizontal: s(16),
        borderRadius: ms(5),
        labelVariant: 'button' as const,
        labelWeight: 'semibold' as const,
        spinnerSize: 'small' as const,
        sideSlot: s(20),
        contentGap: s(8),
      };
    case 'l':
      return {
        height: vs(48),
        paddingHorizontal: s(20),
        borderRadius: ms(12),
        labelVariant: 'button' as const,
        labelWeight: 'semibold' as const,
        spinnerSize: 'small' as const,
        sideSlot: s(20),
        contentGap: s(10),
      };
    case 'xl':
      return {
        height: vs(75),
        paddingHorizontal: s(10),
        borderRadius: ms(14),
        labelVariant: 'button' as const,
        labelWeight: 'semibold' as const,
        spinnerSize: 'small' as const,
        sideSlot: s(34),
        contentGap: s(10),
      };
    case 'm':
    default:
      return {
        height: vs(40),
        paddingHorizontal: s(20),
        borderRadius: ms(8),
        labelVariant: 'button' as const,
        labelWeight: 'semibold' as const,
        spinnerSize: 'small' as const,
        sideSlot: s(20),
        contentGap: s(10),
      };
  }
}

function createBaseStyles() {
  return StyleSheet.create({
    buttonBase: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: vs(2),
    },
    content: {
      flexDirection: 'row',
      flex:1,
      // flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'center',
      gap: s(10),
    },
  });
}

export function CtaButton({
  label,
  flex = false,
  onPress,
  testID = DEFAULT_TEST_ID,
  disabled = false,
  loading = false,
  variant = 'primarySolid',
  size = 'm',
  fullWidth = false,
  leftSlot,
  rightSlot,
}: CtaButtonProps) {
  const theme = useTheme<AppRestyleTheme>();
  const isDisabled = disabled || loading;

  const sizeTokens = useMemo(() => getSizeTokens(size), [size]);
  const v = useMemo(() => getCtaButtonColors(theme.colors, variant), [theme.colors, variant]);
  const baseStyles = useMemo(() => createBaseStyles(), []);

  const stateStyles = useMemo(() => {
    return StyleSheet.create({
      button: {
        height: sizeTokens.height,
        paddingHorizontal: sizeTokens.paddingHorizontal,
        borderRadius: sizeTokens.borderRadius,
        backgroundColor: v.bg,
      },
      buttonPressed: {
        height: sizeTokens.height,
        paddingHorizontal: sizeTokens.paddingHorizontal,
        borderRadius: sizeTokens.borderRadius,
        backgroundColor: v.bgPressed,
      },
      content: {
        gap: sizeTokens.contentGap,
      },
      sideSlot: {
        width: sizeTokens.sideSlot,
        height: sizeTokens.sideSlot,
        alignItems: 'center',
        justifyContent: 'center',
      },
      disabledOpacity: {
        opacity: v.disabledOpacity,
      },
    });
  }, [
    sizeTokens.borderRadius,
    sizeTokens.contentGap,
    sizeTokens.height,
    sizeTokens.paddingHorizontal,
    v.bg,
    v.bgPressed,
    v.disabledOpacity,
  ]);

  const resolvedLabelColor = isDisabled ? v.labelDisabled : v.label;
  const resolvedLoaderTrack = v.loaderTrack;

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        baseStyles.buttonBase,
        flex ? { flex:1 } : undefined,
        fullWidth ? { width:'100%' } : undefined,
        pressed && !isDisabled ? stateStyles.buttonPressed : stateStyles.button,
        isDisabled ? stateStyles.disabledOpacity : undefined,
      ]}
      testID={testID}
    >
      {({ pressed }) => {
        const labelColor = isDisabled ? v.labelDisabled : pressed ? v.labelPressed : v.label;
        return (
          <View style={[baseStyles.content, stateStyles.content]}>
            <View style={stateStyles.sideSlot}>
              {loading ? (
                <ActivityIndicator
                  testID={`${testID}.loader`}
                  color={resolvedLabelColor}
                  size={sizeTokens.spinnerSize}
                  {...(resolvedLoaderTrack ? { trackColor: resolvedLoaderTrack } : {})}
                />
              ) : (
                leftSlot ?? null
              )}
            </View>
            <View style={{minWidth:s(50)}}>
            <Typography
              variant={sizeTokens.labelVariant}
              weight={sizeTokens.labelWeight}
              style={{ opacity: loading ? 0.9 : 1, color: labelColor,lineHeight: vs(14), }}
              numberOfLines={2}
              >
                {label}
              </Typography>
            </View>

            <View style={stateStyles.sideSlot}>{rightSlot ?? null}</View>
          </View>
        );
      }}
    </Pressable>
  );
}

