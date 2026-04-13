import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import { PaidServicesPromoBanner } from '@/screens/PaidServices/components/PaidServicesPromoBanner';
import { PaidServicesPromotionServiceRow } from '@/screens/PaidServicesPromotion/components/PaidServicesPromotionServiceRow';
import type { AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';

import { createPaidServicesPromotionServicesSectionStyles } from './PaidServicesPromotionServicesSection.styles';
import type { PaidServicesPromotionServicesSectionProps } from './PaidServicesPromotionServicesSection.types';

export const PaidServicesPromotionServicesSection = memo(function PaidServicesPromotionServicesSection(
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
              <Pressable
                testID='paid-services-promotion-top-days-trigger'
                style={styles.topDaysRow}
                onPress={props.onOpenTopDaysModal}
                accessibilityRole='button'>
                <Typography variant='caption' style={styles.mutedText}>
                  {props.topDaysLabel}
                </Typography>
                <View style={styles.topDaysValueCluster}>
                  <Typography weight='semibold'>{props.topDaysValueLabel}</Typography>
                  <SymbolView
                    name={'chevron.down' as React.ComponentProps<typeof SymbolView>['name']}
                    size={s(14)}
                    tintColor={theme.colors.foregroundSubdued}
                  />
                </View>
              </Pressable>
            ) : null}
            {row.key === 'top' && row.enabled ? (
              <PaidServicesPromoBanner tone='success' message={props.topTierHintMessage} />
            ) : null}
            {idx < props.serviceRows.length - 1 ? <View style={styles.rowDivider} /> : null}
          </View>
        ))}
      </View>
    </>
  );
});
