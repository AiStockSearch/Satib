import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';

import { homeOfferPricePillStyles as styles } from './HomeOfferPricePill.styles';

export type HomeOfferPricePillProps = {
  text: string;
  isHighlighted: boolean;
  highlightBgColor: string;
  testID: string;
};

export const HomeOfferPricePill = memo(function HomeOfferPricePill({
  text,
  isHighlighted,
  highlightBgColor,
  testID,
}: HomeOfferPricePillProps) {
  const t = text.trim();
  const themed = useMemo(() => {
    return StyleSheet.create({
      highlightedBg: {
        backgroundColor: highlightBgColor,
      },
      plainBg: {
        backgroundColor: 'transparent',
      },
    });
  }, [highlightBgColor]);

  if (!t) return null;

  return (
    <View
      style={[
        styles.pill,
        isHighlighted ? styles.pillHighlighted : styles.pillPlain,
        isHighlighted ? themed.highlightedBg : themed.plainBg,
      ]}
      testID={testID}
    >
      <Typography weight='medium' style={styles.text} numberOfLines={1}>
        {t}
      </Typography>
    </View>
  );
});

