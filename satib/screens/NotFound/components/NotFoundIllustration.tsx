import { useTheme } from '@shopify/restyle';
import { StyleSheet } from 'react-native';

import { AppImage } from '@/components/Molecules/AppImage';
import type { AppRestyleTheme } from '@/theme';

import { vs } from '@/utils/scale';

const illustration404 = require('../../../assets/images/icon.png');

export function NotFoundIllustration() {
  const { colors } = useTheme<AppRestyleTheme>();
  return (
    <AppImage
      source={illustration404}
      containerStyle={[styles.illustration, { backgroundColor: colors.backgroundRegular }]}
      imageStyle={styles.illustration}
      contentFit='contain'
    />
  );
}

const styles = StyleSheet.create({
  illustration: {
    width: vs(343),
    height: vs(209),
    // marginBottom: vs(18),
  },
});

