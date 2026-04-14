/* eslint-disable lingui/no-unlocalized-strings */
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

export type PromotionAdSelectCheckoutFooterProps = {
  selectedCountLabel: string;
  selectedCount: number;
  totalValue: string;
  continueLabel: string;
  canContinue: boolean;
  onPressContinue: () => void;
};

export const PromotionAdSelectCheckoutFooter = memo(function PromotionAdSelectCheckoutFooter(
  props: PromotionAdSelectCheckoutFooterProps
) {
  const theme = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        card: {
          backgroundColor: theme.colors.settingsCardSurface,
          borderColor: theme.colors.settingsRowSeparator,
        },
      }),
    [theme.colors]
  );

  return (
    <View style={[styles.footer, themed.card]} testID='paid-services-ad-select-sticky-summary'>
      <View style={styles.footerRow}>
        <Typography variant='body' style={styles.footerLeft}>
          {props.selectedCountLabel}: {props.selectedCount}
        </Typography>
        <Typography variant='body' weight='bold' style={styles.footerRight}>
          {props.totalValue}
        </Typography>
      </View>
      <CtaButton
        testID='paid-services-ad-select-continue'
        label={props.continueLabel}
        onPress={props.onPressContinue}
        variant='primarySolid'
        size='s'
        disabled={!props.canContinue}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: s(16),
    paddingTop: vs(12),
    paddingBottom: vs(12),
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: vs(10),
  },
  footerLeft: {
    flex: 1,
    marginRight: s(8),
  },
  footerRight: {},
});
