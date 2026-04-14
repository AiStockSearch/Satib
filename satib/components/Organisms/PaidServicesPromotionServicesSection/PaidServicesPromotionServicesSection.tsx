import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { View } from 'react-native';

import { AppTextField } from '@/components/Molecules/AppTextField';
import { Typography } from '@/components/Typography';
import { withRuntimeSafeBlock } from '@/core/runtime';
import { PaidServicesPromotionServiceRow } from '@/screens/PaidServicesPromotion/components/PaidServicesPromotionServiceRow';
import type { AppRestyleTheme } from '@/theme';
import { createPaidServicesPromotionServicesSectionStyles } from './PaidServicesPromotionServicesSection.styles';
import type { PaidServicesPromotionServicesSectionProps } from './PaidServicesPromotionServicesSection.types';
import PaidServicesPromoBanner from '@/components/Molecules/PaidServicesPromoBanner';

const PaidServicesPromotionServicesSectionBase = memo(function PaidServicesPromotionServicesSection(
  props: PaidServicesPromotionServicesSectionProps,
) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createPaidServicesPromotionServicesSectionStyles(theme.colors), [theme.colors]);

  return (
    <>
      <Typography weight='semibold' style={styles.sectionTitle}>
        {props.sectionTitle}
      </Typography>
      <View style={styles.card}>
        {props.serviceRows.map((row, idx) => (
          <View key={row.key}>
            <PaidServicesPromotionServiceRow row={row} onToggle={(value) => props.onToggleService(row.key, value)} />
            {row.key === 'top' && row.enabled ? (
              <View style={styles.topEnabledBlock}>
                <AppTextField
                  testID='paid-services-promotion-top-days-trigger'
                  label={props.topDaysLabel}
                  value={props.topDaysValueLabel}
                  onChangeText={props.onOpenTopDaysModal}
                  mode='picker'
                  placeholder={props.topDaysValueLabel}
                  placeholderTextColor={theme.colors.foregroundSubdued}
                  inputRowStyle={styles.topDaysRow}
                  onPress={props.onOpenTopDaysModal}
                />
                <PaidServicesPromoBanner />
              </View>
            ) : null}
            {idx < props.serviceRows.length - 1 ? <View style={styles.rowDivider} /> : null}
          </View>
        ))}
      </View>
    </>
  );
});

export const PaidServicesPromotionServicesSection = withRuntimeSafeBlock(PaidServicesPromotionServicesSectionBase, {
  blockName: 'PaidServicesPromotionServicesSection',
});
