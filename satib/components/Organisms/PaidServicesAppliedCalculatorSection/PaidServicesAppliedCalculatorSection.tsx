import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { PaidServicesAppliedRow } from '@/components/Molecules/PaidServicesAppliedRow';
import { Typography } from '@/components/Typography';
import { withRuntimeSafeBlock } from '@/core/runtime';
import type { AppRestyleTheme } from '@/theme';

import { createPaidServicesAppliedCalculatorSectionStyles } from './PaidServicesAppliedCalculatorSection.styles';
import type { PaidServicesAppliedCalculatorSectionProps } from './PaidServicesAppliedCalculatorSection.types';

const PaidServicesAppliedCalculatorSectionBase = memo(function PaidServicesAppliedCalculatorSection(
  props: PaidServicesAppliedCalculatorSectionProps,
) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createPaidServicesAppliedCalculatorSectionStyles(theme.colors), [theme.colors]);

  return (
    <>
      <Typography weight='semibold' style={styles.sectionTitle}>
        {props.sectionTitle}
      </Typography>
      <View style={styles.card} testID='paid-services-promotion-applied-card'>
        {props.appliedCalculatorRows.map((row, idx) => (
          <View
            key={row.rowKey}
            style={idx > 0 ? styles.appliedRowSpacing : undefined}
            testID={`paid-services-promotion-applied-row-wrap-${row.rowKey}`}>
            <PaidServicesAppliedRow
              label={row.label}
              variant={row.variant}
              testID={`paid-services-promotion-applied-row-${row.rowKey}`}
            />
          </View>
        ))}
        <View style={styles.appliedRowSpacing}>
          <PaidServicesAppliedRow
            label={props.appliedPerDayLabel}
            variant={{ type: 'text', value: props.appliedPerDayValue }}
            testID='paid-services-promotion-applied-per-day'
          />
        </View>
        <View style={styles.appliedRowSpacing}>
          <PaidServicesAppliedRow
            label={props.appliedTotalLabel}
            variant={{ type: 'text', value: props.appliedTotalValue }}
            valueWeight='semibold'
            testID='paid-services-promotion-applied-total'
          />
        </View>
      </View>
    </>
  );
});

export const PaidServicesAppliedCalculatorSection = withRuntimeSafeBlock(PaidServicesAppliedCalculatorSectionBase, {
  blockName: 'PaidServicesAppliedCalculatorSection',
});
