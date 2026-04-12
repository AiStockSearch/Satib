import React, { useMemo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { CtaButtonProps, CtaButtonSize } from './CtaButton.types';
import { getCtaButtonColors } from './ctaButtonCatalog';

const DEFAULT_TEST_ID = 'cta-button';

/**
 * Layout and typography tokens for a given `CtaButtonSize` (heights, padding, spinner).
 */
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
    },
    content: {
      flexDirection: 'row',
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: s(10),
    },
    fullWidth: {
      width: '100%',
    },
    flex: {
      flex: 1,
    },
    labelContainer: {
      flexGrow: 1,
      minWidth: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    labelContainerWithSlots: {
      flexGrow: 0,
    },
    label: {
      textAlign: 'center',
      lineHeight: vs(14),
      fontSize: ms(14),
    },
  });
}

export function CtaButton({
  label,
  flex = false,
  onPress,
  testID = DEFAULT_TEST_ID,
  accessibilityLabel,
  accessibilityHint,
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
      labelLoading: {
        opacity: 0.9,
      },
      labelColor: {
        color: v.label,
      },
      labelColorPressed: {
        color: v.labelPressed,
      },
      labelColorDisabled: {
        color: v.labelDisabled,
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
    v.label,
    v.labelDisabled,
    v.labelPressed,
  ]);

  const resolvedLabelColor = isDisabled ? v.labelDisabled : v.label;
  const resolvedLoaderTrack = v.loaderTrack;
  const activityIndicatorExtraProps = resolvedLoaderTrack ? { trackColor: resolvedLoaderTrack } : {};

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        baseStyles.buttonBase,
        flex ? baseStyles.flex : undefined,
        fullWidth ? baseStyles.fullWidth : undefined,
        pressed && !isDisabled ? stateStyles.buttonPressed : stateStyles.button,
        isDisabled ? stateStyles.disabledOpacity : undefined,
      ]}
      testID={testID}
    >
      {({ pressed }) => {
        const labelColorStyle = isDisabled
          ? stateStyles.labelColorDisabled
          : pressed
            ? stateStyles.labelColorPressed
            : stateStyles.labelColor;
        return (
          <View style={[baseStyles.content, stateStyles.content]}>
            {loading || leftSlot ? <View style={stateStyles.sideSlot}>
              {loading ? (
                <ActivityIndicator
                  testID={`${testID}.loader`}
                  color={resolvedLabelColor}
                  size={sizeTokens.spinnerSize}
                  {...activityIndicatorExtraProps}
                />
              ) : (
                leftSlot ?? null
              )}
            </View> : null}
            <View
              style={[
                baseStyles.labelContainer,
                loading || leftSlot || rightSlot ? baseStyles.labelContainerWithSlots : undefined,
              ]}
            >
              <Typography
                variant={sizeTokens.labelVariant}
                weight={sizeTokens.labelWeight}
                style={[baseStyles.label, labelColorStyle, loading ? stateStyles.labelLoading : undefined]}
                numberOfLines={2}
              >
                {label}
              </Typography>
            </View>

            {rightSlot ? <View style={stateStyles.sideSlot}>{rightSlot ?? null}</View> : null}
          </View>
        );
      }}
    </Pressable>
  );
}

