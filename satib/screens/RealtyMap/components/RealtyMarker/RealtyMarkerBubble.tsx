import { Typography } from '@/components/Typography';
import { colors as colorConstants } from '@/constants/Colors';
import { vs } from '@/utils/scale';
import { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
type Variant = 'default' | 'favorite' | 'cluster';

type Props = {
  variant: Variant;
  label: string;
  count?: number;
  testID?: string;
};

export const RealtyMarkerBubble = memo(function RealtyMarkerBubble({ variant, label, count, testID }: Props) {
  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: {
          minWidth: variant === 'favorite' ? 58 : 37, height: 34,
          flexDirection: 'row',
          overflow: 'hidden',
          borderWidth: vs(2),
          borderColor: colorConstants.badge.text,
          borderRadius: vs(4),

          backgroundColor: colorConstants.external.text, justifyContent: 'center', alignItems: 'center'
        },
        countText: {
          color: 'dark',
          fontSize: vs(10),
          lineHeight: vs(10),
        },
        label: {
          color: colorConstants.mainColor.text,
          paddingHorizontal: vs(4),
          fontSize: vs(12),
          lineHeight: vs(12),
        },
      }),
    [variant],
  );

  return (
    <View testID={testID} style={[styles.root, {
      backgroundColor: variant === 'favorite' ? '#FF0000' : colorConstants.external.text,
    }]}>
      {variant === 'cluster' && typeof count === 'number' ? (
        <Typography weight="medium" style={{
          color: 'black', backgroundColor: '#FFFFFFFF', paddingHorizontal: vs(4),
          fontSize: vs(12),
          lineHeight: vs(12),
          paddingVertical: vs(6),
        }}>
          {count}
        </Typography>
      ) : null}
      <Typography weight='bold' numberOfLines={1} style={{
        color: '#FFFFFF',
        paddingHorizontal: vs(4),
        fontSize: vs(12),
        lineHeight: vs(12),
        paddingVertical: vs(6),

      }}>
        {label}
      </Typography>
    </View>
  );
});
