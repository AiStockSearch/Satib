import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { colors as colorsConstants } from '@/constants/Colors';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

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
  const { colors } = useTheme<AppRestyleTheme>();
  const t = text.trim();
  const themed = useMemo(() => {
    return StyleSheet.create({
      highlightedBg: {
        backgroundColor: highlightBgColor,
      },
      plainBg: {
        backgroundColor: 'transparent',
      },
      textColor: {
        color: isHighlighted ? colorsConstants.mainColor.text : colorsConstants.mainColor.text,
      },
    });
  }, [colors.foregroundRegular, colors.homeOfferGridPricePillInk, highlightBgColor, isHighlighted]);

  if (!t) return null;

  return (
    <View style={styles.row}>
      <View
        style={[
          styles.pill,
          isHighlighted ? styles.pillHighlighted : styles.pillPlain,
          isHighlighted ? themed.highlightedBg : themed.plainBg,
        ]}
        testID={testID}
      >
        <Typography weight='regular' style={[styles.text]} numberOfLines={1}>
          {t}
        </Typography>
      </View>
    </View>
  );
});

