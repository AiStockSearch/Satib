import { memo, useMemo } from 'react';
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
  const [step1, step2] = props?.active || [false,false]
  return (
    <>
      <View style={styles.row} testID={props.testID ?? 'paid-services-promotion-stepper'}>
        <View style={{
          width: 55, height: 55, borderWidth: 1, borderRadius: 9999, alignItems: 'center',
          borderColor: '#969DA3',
          justifyContent: 'center', backgroundColor: '#fffff'
        }}>

          <View style={styles.step1Column}>
            <View style={[styles.circleActive]}>
              <View style={{
                position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Typography weight='semibold' style={styles.circleActiveText}>
                  1
                </Typography>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.trackWrap}>
          <View style={styles.trackLineRow}>
            <View style={[styles.trackDone,step2&&{flex:0.8}]} />
            <View style={[styles.trackTodo,step2 &&{flex:0.2}]} />
          </View>
          <View style={styles.junctionMark} pointerEvents='none' />
        </View>

        <View style={[
          {
            width: 55, height: 55, borderWidth: 1, borderRadius: 9999, alignItems: 'center',
            borderColor: '#e4e4e4',
            justifyContent: 'center',
            backgroundColor: '#fffff'
          },
          step2 && {
            borderColor: '#969DA3',
          }
        ]}>

          <View style={styles.step2Column}>
            <View style={[styles.circleIdle, step2 && styles.circleActive]}>
              <View style={{
                position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Typography weight='semibold' style={[styles.circleActiveText, !step2 && styles.circleIdleText]}>
                  2
                </Typography>
              </View>
            </View>
          </View>
        </View>
      </View>
    </>
  );
});
