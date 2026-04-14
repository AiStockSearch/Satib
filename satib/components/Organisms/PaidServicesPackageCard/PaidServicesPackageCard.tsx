import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { PaidServicesPackagePriceColumn } from '@/components/Molecules/PaidServicesPackagePriceColumn';
import { Typography } from '@/components/Typography';
import { withRuntimeSafeBlock } from '@/core/runtime';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

export type PaidServicesPackageCardProps = {
  title: string;
  discountLabel: string;
  totalFormatted: string;
  perUnitFormatted: string;
  perUnitCaption: string;
  selected: boolean;
  onPress: () => void;
  testID: string;
};

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      borderRadius: ms(12),
      borderWidth: 1.5,
      borderColor: colors.settingsCardBorder,
      backgroundColor: colors.settingsCardSurface,
      paddingVertical: vs(14),
      paddingHorizontal: s(14),
      marginBottom: vs(8),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    cardSelected: {
      borderColor: colors.paymentCtaBg,
      borderWidth: 2,
    },
    radioCol: {
      marginRight: s(10),
      paddingTop: vs(2),
    },
    radioOuter: {
      width: s(20),
      height: s(20),
      borderRadius: s(10),
      borderWidth: 2,
      borderColor: colors.settingsRowSeparator,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioOuterSelected: {
      borderColor: colors.paymentCtaBg,
    },
    radioInner: {
      width: s(10),
      height: s(10),
      borderRadius: s(5),
      backgroundColor: colors.paymentCtaBg,
    },
    mid: {
      flex: 1,
      marginRight: s(8),
    },
    title: {
      color: colors.foregroundRegular,
      fontSize: ms(14),
      lineHeight: vs(18),
    },
    leftCluster: {
      flexDirection: 'row',
      flex: 1,
    },
  });
}

const PaidServicesPackageCardBase = memo(function PaidServicesPackageCard({
  title,
  discountLabel,
  totalFormatted,
  perUnitFormatted,
  perUnitCaption,
  selected,
  onPress,
  testID,
}: PaidServicesPackageCardProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);

  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      accessibilityRole='radio'
      accessibilityState={{ selected }}
      style={[styles.card, selected && styles.cardSelected]}
    >
      <View style={styles.leftCluster}>
        <View style={styles.radioCol}>
          <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>{selected ? <View style={styles.radioInner} /> : null}</View>
        </View>
        <View style={styles.mid}>
          <Typography weight='bold' style={styles.title}>
            {title}
          </Typography>
        </View>
      </View>
      <PaidServicesPackagePriceColumn
        testID={`${testID}-price-column`}
        discountLabel={discountLabel}
        totalFormatted={totalFormatted}
        perUnitFormatted={perUnitFormatted}
        perUnitCaption={perUnitCaption}
      />
    </Pressable>
  );
});

export const PaidServicesPackageCard = withRuntimeSafeBlock(PaidServicesPackageCardBase, {
  blockName: 'PaidServicesPackageCard',
});
