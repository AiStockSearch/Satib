/* eslint-disable lingui/no-unlocalized-strings */
import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { SettingsFormCheckboxRow } from '@/components/Molecules/SettingsFormCheckboxRow';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type PromotionAdSelectCheckoutFooterProps = {
  /** Полная строка итога, например «Итого за 6 услуг». */
  totalSummaryLabel: string;
  totalAmountFormatted: string;
  bonusRowLabel: string;
  bonusAmountFormatted: string;
  termsCheckboxLabel: string;
  termsAccepted: boolean;
  onToggleTerms: () => void;
  supportLinkLabel: string;
  onPressSupport: () => void;
  backLabel: string;
  proceedToPaymentLabel: string;
  canProceedToPayment: boolean;
  onPressBack: () => void;
  onPressProceedToPayment: () => void;
};

export const PromotionAdSelectCheckoutFooter = memo(function PromotionAdSelectCheckoutFooter(
  props: PromotionAdSelectCheckoutFooterProps
) {
  const theme = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        card: {
          backgroundColor: theme.colors.settingsCardSurface,
          borderColor: theme.colors.settingsRowSeparator,
          borderTopWidth: StyleSheet.hairlineWidth,
          paddingHorizontal: s(16),
          paddingTop: vs(12),
          paddingBottom: Math.max(insets.bottom, vs(12)),
        },
        row: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: vs(8),
        },
        totalLeft: {
          flex: 1,
          marginRight: s(8),
        },
        bonusValue: {
          color: theme.colors.figmaSystemSuccess,
          fontWeight: '600',
        },
        supportLink: {
          marginTop: vs(6),
          marginBottom: vs(10),
          alignSelf: 'flex-start',
        },
        supportLinkText: {
          color: theme.colors.modalLinkText,
          textDecorationLine: 'underline',
          fontSize: ms(12),
        },
        checkboxBlock: {
          marginBottom: vs(10),
        },
        buttonsRow: {
          flexDirection: 'row',
          gap: s(10),
          alignItems: 'stretch',
          marginBottom:20,
        },
        buttonGrow: {
          flex: 1,
        },
      }),
    [insets.bottom, theme.colors]
  );

  return (
    <View style={themed.card} testID='paid-services-ad-select-sticky-summary'>
      <View style={themed.row}>
        <Typography variant='body' style={themed.totalLeft}>
          {props.totalSummaryLabel}
        </Typography>
        <Typography variant='body' weight='bold'>
          {props.totalAmountFormatted}
        </Typography>
      </View>
      <View style={themed.row}>
        <Typography variant='body'>{props.bonusRowLabel}</Typography>
        <Typography variant='body' style={themed.bonusValue}>
          {props.bonusAmountFormatted}
        </Typography>
      </View>
     
      <View style={themed.buttonsRow}>
          <CtaButton
            testID='paid-services-ad-select-back'
            label={props.backLabel}
            onPress={props.onPressBack}
            variant='neutralSolid'
            size='s'
            flex
          />
          <CtaButton
            testID='paid-services-ad-select-proceed-pay'
            label={props.proceedToPaymentLabel}
            onPress={props.onPressProceedToPayment}
            variant='primarySolid'
            size='s'
            disabled={!props.canProceedToPayment}
            flex
          />
      </View>
      <View style={themed.checkboxBlock}>
        <SettingsFormCheckboxRow
          testID='paid-services-ad-select-promotion-terms-checkbox'
          label={props.termsCheckboxLabel}
          checked={props.termsAccepted}
          onToggle={props.onToggleTerms}
        />
      </View>
    </View>
  );
});
