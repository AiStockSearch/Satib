import  { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { SettingsFormCheckboxRow } from '@/components/Molecules/SettingsFormCheckboxRow';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs, ms } from '@/utils/scale';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { PaidServicesCheckoutFooterProps } from './PaidServicesCheckoutFooter.types';

export const PaidServicesCheckoutFooter = memo(function PaidServicesCheckoutFooter(
  props: PaidServicesCheckoutFooterProps,
) {
  const insets = useSafeAreaInsets();
  const theme = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        footer: {
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: theme.colors.settingsRowSeparator,
          backgroundColor: theme.colors.settingsCardSurface,
          paddingHorizontal: s(16),
          paddingTop: vs(12),
        },
        summaryRow: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: vs(10),
        },
        summaryLeft: {
          color: theme.colors.foregroundRegular,
          flex: 1,
          fontSize: ms(14),
          lineHeight: vs(18),
          marginRight: s(8),
        },
        summaryRight: {
          color: theme.colors.foregroundRegular,
          fontWeight: '700',
          fontSize: ms(14),
          lineHeight: vs(18),
        },
        checkboxWrap: {
          marginTop: vs(12),
        },
      }),
    [props.bottomInset, theme.colors],
  );

  return (
    <View style={[themed.footer,{paddingBottom: insets.bottom+vs(12)}]}>
      <View style={themed.summaryRow}>
        <Typography variant='body' weight='medium' style={themed.summaryLeft}>
          {props.footerSummaryLeft}
        </Typography>
        <Typography variant='body' weight='bold' style={themed.summaryRight}>
          {props.footerTotalFormatted}
        </Typography>
      </View>
      <CtaButton
        testID='paid-services-proceed'
        label={props.proceedLabel}
        onPress={props.onPressProceed}
        variant='primarySolid'
        size='s'
        disabled={props.proceedDisabled}
      />
      <View style={themed.checkboxWrap}>
        <SettingsFormCheckboxRow
          testID='paid-services-terms-checkbox'
          label={props.termsCheckboxLabel}
          checked={props.termsAccepted}
          onToggle={props.onToggleTerms}
        />
      </View>
    </View>
  );
});
