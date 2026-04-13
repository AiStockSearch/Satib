/**
 * Presentation: Restyle theme, StyleSheet, layout. Pure rules live in `ctaButton*.ts` (size tokens, render plan, a11y).
 */
import React, { useMemo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import type { CtaButtonProps } from './CtaButton.types';
import { createCtaButtonAccessibilityProps } from './ctaButtonAccessibility';
import { getCtaButtonColors } from './ctaButtonCatalog';
import { createCtaButtonRenderPlan } from './ctaButtonRenderPlan';
import { getCtaButtonSizeTokens } from './ctaButtonSizeTokens';

const DEFAULT_TEST_ID = 'cta-button';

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
  labelStyle,
}: CtaButtonProps) {
  const theme = useTheme<AppRestyleTheme>();
  const hasLeftSlot = Boolean(leftSlot);
  const hasRightSlot = Boolean(rightSlot);

  const renderPlan = useMemo(
    () => createCtaButtonRenderPlan({ loading, hasLeftSlot, hasRightSlot }),
    [loading, hasLeftSlot, hasRightSlot],
  );

  const a11yProps = useMemo(
    () =>
      createCtaButtonAccessibilityProps({
        label,
        accessibilityLabel,
        accessibilityHint,
        disabled,
        loading,
      }),
    [label, accessibilityLabel, accessibilityHint, disabled, loading],
  );

  const isDisabled = a11yProps.disabled;

  const sizeTokens = useMemo(() => getCtaButtonSizeTokens(size), [size]);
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
  const activityIndicatorExtraProps = useMemo(
    () => (resolvedLoaderTrack ? { trackColor: resolvedLoaderTrack } : {}),
    [resolvedLoaderTrack],
  );

  return (
    <Pressable
      {...a11yProps}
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
            {renderPlan.showLeadingSlot ? (
              <View accessible={false} style={stateStyles.sideSlot}>
                {loading ? (
                  <ActivityIndicator
                    accessible={false}
                    testID={`${testID}.loader`}
                    color={resolvedLabelColor}
                    size={sizeTokens.spinnerSize}
                    {...activityIndicatorExtraProps}
                  />
                ) : (
                  leftSlot ?? null
                )}
              </View>
            ) : null}
            <View
              style={[
                baseStyles.labelContainer,
                renderPlan.useLabelContainerWithSlots ? baseStyles.labelContainerWithSlots : undefined,
              ]}
            >
              <Typography
                accessible={false}
                variant={sizeTokens.labelVariant}
                weight={sizeTokens.labelWeight}
                style={[baseStyles.label, labelColorStyle, loading ? stateStyles.labelLoading : undefined, labelStyle]}
                numberOfLines={2}
              >
                {label}
              </Typography>
            </View>

            {renderPlan.showRightSlot ? (
              <View accessible={false} style={stateStyles.sideSlot}>
                {rightSlot ?? null}
              </View>
            ) : null}
          </View>
        );
      }}
    </Pressable>
  );
}

