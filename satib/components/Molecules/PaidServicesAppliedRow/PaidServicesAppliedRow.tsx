import { memo, useMemo } from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

import { createPaidServicesAppliedRowStyles } from './PaidServicesAppliedRow.styles';
import type { PaidServicesAppliedRowProps } from './PaidServicesAppliedRow.types';

export const PaidServicesAppliedRow = memo(function PaidServicesAppliedRow(props: PaidServicesAppliedRowProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createPaidServicesAppliedRowStyles(theme), [theme]);

  return (
    <View style={styles.row} testID={props.testID}>
      <Typography variant='body' weight='medium' style={styles.label}>
        {props.label}
      </Typography>
      <View style={styles.leader} />
      {props.variant.type === 'text' ? (
        <Typography variant='body' weight={props.valueWeight ?? 'medium'} style={styles.value}>
          {props.variant.value}
        </Typography>
      ) : (
        <Typography variant='body' weight='semibold' style={styles.check}>
          ✓
        </Typography>
      )}
    </View>
  );
});
