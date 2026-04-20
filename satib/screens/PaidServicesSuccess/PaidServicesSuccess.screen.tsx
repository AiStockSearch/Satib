import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { getFloatingBottomTabClearance } from '@/components/AppBottomTabs/metrics';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { s, vs } from '@/utils/scale';
import { colors as colorsConstants } from '@/constants/Colors';
import type { PaidServicesSuccessViewProps } from './PaidServicesSuccess.types';

export const PaidServicesSuccessView = memo(function PaidServicesSuccessView({
  bottomInset,
  screenBg,
  title,
  successVariant,
  headline,
  detailMessage,
  orderLabel,
  orderRef,
  goProfileLabel,
  goHomeLabel,
  promotionSinglePrimaryLabel,
  promotionSingleSecondaryLabel,
  promotionPackagePrimaryLabel,
  promotionPackageSecondaryLabel,
  onPressBack,
  onPressGoProfile,
  onPressGoHome,
  onPressPromotionSinglePrimary,
  onPressPromotionSingleSecondary,
  onPressPromotionPackagePrimary,
  onPressPromotionPackageSecondary,
}: PaidServicesSuccessViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        screen: { backgroundColor: screenBg },
        detail: { color: theme.colors.foregroundSubdued, textAlign: 'center' },
        orderLine: { color: theme.colors.foregroundRegular, textAlign: 'center' },
        contentPad: {
          paddingBottom: Math.max(getFloatingBottomTabClearance(bottomInset), vs(24)),
        },
      }),
    [bottomInset, screenBg, theme.colors.foregroundRegular, theme.colors.foregroundSubdued],
  );

  const isPromotionVariant = successVariant === 'promotion_single' || successVariant === 'promotion_package';

  return (
    <View style={[styles.root, themed.screen]} testID='paid-services-success-screen'>
      <AppHeader 
          backgroundColor={colorsConstants.mainColor.background}
          actionGlyphTint={colorsConstants.mainColor.text} 
      title={title} canGoBack onPressBack={onPressBack} />
      <View style={[styles.content, themed.contentPad]}>
        <Typography variant='heading1' style={styles.heading}>
          {headline}
        </Typography>

        {isPromotionVariant ? (
          <View style={styles.actions}>
            {successVariant === 'promotion_single' ? (
              <>
                <CtaButton
                  testID='paid-services-success-promotion-single-primary'
                  label={promotionSinglePrimaryLabel}
                  onPress={onPressPromotionSinglePrimary}
                  variant='primarySolid'
                  size='m'
                />
                <CtaButton
                  testID='paid-services-success-promotion-single-secondary'
                  label={promotionSingleSecondaryLabel}
                  onPress={onPressPromotionSingleSecondary}
                  variant='neutralSolid'
                  size='m'
                />
              </>
            ) : (
              <>
                <CtaButton
                  testID='paid-services-success-promotion-package-primary'
                  label={promotionPackagePrimaryLabel}
                  onPress={onPressPromotionPackagePrimary}
                  variant='primarySolid'
                  size='m'
                />
                <CtaButton
                  testID='paid-services-success-promotion-package-secondary'
                  label={promotionPackageSecondaryLabel}
                  onPress={onPressPromotionPackageSecondary}
                  variant='neutralSolid'
                  size='m'
                />
              </>
            )}
          </View>
        ) : (
          <>
            <Typography variant='body' style={[styles.order, themed.orderLine]}>
              {orderLabel} {orderRef}
            </Typography>
            <Typography variant='caption' style={[styles.hint, themed.detail]}>
              {detailMessage}
            </Typography>
            <View style={styles.actions}>
              <CtaButton
                testID='paid-services-success-profile'
                label={goProfileLabel}
                onPress={onPressGoProfile}
                variant='neutralSolid'
                size='m'
              />
              <CtaButton
                testID='paid-services-success-home'
                label={goHomeLabel}
                onPress={onPressGoHome}
                variant='primarySolid'
                size='m'
              />
            </View>
          </>
        )}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: s(20),
    paddingTop: vs(32),
    gap: vs(12),
  },
  heading: {
    textAlign: 'center',
  },
  order: {
    marginTop: vs(8),
  },
  hint: {
    marginBottom: vs(16),
  },
  actions: {
    gap: vs(12),
    width: '100%',
  },
});
