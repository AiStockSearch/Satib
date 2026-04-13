import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

import { createPaidServicesPromotionStepperStyles } from './PaidServicesPromotionStepper.styles';
import type { PaidServicesPromotionStepperProps } from './PaidServicesPromotionStepper.types';

export const PaidServicesPromotionStepper = memo(function PaidServicesPromotionStepper(
  props: PaidServicesPromotionStepperProps,
) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createPaidServicesPromotionStepperStyles(theme.colors), [theme.colors]);

  return (
    <>

    <View style={styles.row} testID={props.testID ?? 'paid-services-promotion-stepper'}>
      <View style={styles.step1Column}>
        <View style={styles.circleActive}>
          <Typography variant='body' style={styles.circleActiveText}>
            1
          </Typography>
        </View>
      </View>

      <View style={styles.trackWrap}>
        <View style={styles.trackLineRow}>
          <View style={styles.trackDone} />
          <View style={styles.trackTodo} />
        </View>
        <View style={styles.junctionMark} pointerEvents='none' />
      </View>

      <View style={styles.step2Column}>
        <View style={styles.circleIdle}>
          <Typography variant='body' style={styles.circleIdleText}>
            2
          </Typography>
        </View>
      </View>
    </View>
        {/* <Typography variant='caption' style={styles.step1Subtitle}>
          {props.step1Subtitle}
        </Typography> */}
    </>
  );
});
