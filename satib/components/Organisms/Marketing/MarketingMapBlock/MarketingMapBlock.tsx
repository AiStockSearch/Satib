import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

export type MarketingMapBlockProps = {
  caption: string;
};

export const MarketingMapBlock = memo(function MarketingMapBlock({ caption }: MarketingMapBlockProps) {
  return (
    <View style={styles.root}>
      <View style={styles.map} />
      <View style={styles.caption}>
        <Typography variant='caption' weight='medium'>
          {caption}
        </Typography>
      </View>
      <View style={styles.pin} />
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    marginVertical: vs(16),
    borderRadius: ms(22),
    overflow: 'hidden',
    backgroundColor: '#EEF5FF',
    height: vs(220),
  },
  map: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.04)',
  },
  caption: {
    position: 'absolute',
    left: s(14),
    bottom: vs(14),
    backgroundColor: 'rgba(255,255,255,0.78)',
    borderRadius: ms(999),
    paddingHorizontal: s(12),
    paddingVertical: vs(8),
  },
  pin: {
    position: 'absolute',
    width: s(20),
    height: s(20),
    borderRadius: ms(999),
    backgroundColor: '#2F7DFF',
    left: '50%',
    top: '50%',
    marginLeft: s(-10),
    marginTop: vs(-10),
    borderWidth: s(3),
    borderColor: 'rgba(255,255,255,0.85)',
  },
});

