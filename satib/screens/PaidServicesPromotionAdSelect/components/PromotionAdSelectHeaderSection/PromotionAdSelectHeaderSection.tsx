/* eslint-disable lingui/no-unlocalized-strings */
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { SettingsFormCheckboxRow } from '@/components/Molecules/SettingsFormCheckboxRow';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

import { PaidServicesPromotionStepper } from '@/screens/PaidServicesPromotion/components/PaidServicesPromotionStepper';

export type PromotionAdSelectHeaderSectionProps = {
  stepSubtitle: string;
  title: string;
  selectAllLabel: string;
  isSelectAllChecked: boolean;
  onToggleAllOnPage: () => void;
};

export const PromotionAdSelectHeaderSection = memo(function PromotionAdSelectHeaderSection(
  props: PromotionAdSelectHeaderSectionProps
) {
  const theme = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        stepTitle: {
          color: theme.colors.foregroundRegular,
        },
        card: {
          backgroundColor: theme.colors.settingsCardSurface,
          borderColor: theme.colors.settingsRowSeparator,
        },
      }),
    [theme.colors]
  );

  return (
    <View>
      <View style={styles.stepperWrap}>
        <PaidServicesPromotionStepper
          step1Subtitle={props.stepSubtitle}
          testID='paid-services-ad-select-stepper'
          active={[true,true]}
        />
      </View>

      <Typography weight='bold' style={[styles.stepTitle, themed.stepTitle]}>
        {props.title}
      </Typography>

      <View style={[styles.selectAllCard, themed.card]}>
        <SettingsFormCheckboxRow
          testID='paid-services-ad-select-select-all'
          label={props.selectAllLabel}
          checked={props.isSelectAllChecked}
          onToggle={props.onToggleAllOnPage}
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  stepperWrap: {
    paddingTop: vs(4),
    marginBottom: vs(10),
  },
  stepTitle: {
    fontSize: ms(16),
    lineHeight: vs(20),
    marginBottom: vs(10),
  },
  selectAllCard: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: ms(12),
    paddingHorizontal: s(12),
    paddingVertical: vs(10),
  },
});
