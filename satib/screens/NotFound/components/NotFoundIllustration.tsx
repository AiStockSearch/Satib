import React from 'react';
import { Image, StyleSheet } from 'react-native';

import { vs } from '@/utils/scale';

const illustration404 = require('../../../assets/images/not-found/illustration_404.png');

export function NotFoundIllustration() {
  return <Image source={illustration404} style={styles.illustration} resizeMode='contain' />;
}

const styles = StyleSheet.create({
  illustration: {
    width: vs(343),
    height: vs(209),
    // marginBottom: vs(18),
  },
});

