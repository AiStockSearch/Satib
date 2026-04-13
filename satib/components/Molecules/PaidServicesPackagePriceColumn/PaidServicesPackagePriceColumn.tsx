import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

import { createPaidServicesPackagePriceColumnStyles } from './PaidServicesPackagePriceColumn.styles';
import type { PaidServicesPackagePriceColumnProps } from './PaidServicesPackagePriceColumn.types';

export const PaidServicesPackagePriceColumn = memo(function PaidServicesPackagePriceColumn({
  discountLabel,
  totalFormatted,
  perUnitFormatted,
  perUnitCaption,
  testID,
}: PaidServicesPackagePriceColumnProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () => createPaidServicesPackagePriceColumnStyles(theme.colors),
    [theme.colors]
  );

  return (
    <View style={styles.root} testID={testID}>
      <View style={styles.priceRow}>
        <View style={styles.discountPill}>
          <Typography weight='medium' style={styles.discountText}>
            {discountLabel}
          </Typography>
        </View>
        <Typography weight='bold' style={styles.total}>
          {totalFormatted}
        </Typography>
      </View>
      <Typography style={styles.perUnit}>
        {perUnitFormatted} {perUnitCaption}
      </Typography>
    </View>
  );
});
