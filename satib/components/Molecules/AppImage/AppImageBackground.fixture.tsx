/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import { AppImageBackground } from './AppImageBackground';

const fixtureStyles = StyleSheet.create({
  box: { width: s(200), minHeight: vs(100) },
  label: { padding: s(8) },
});

export default {
  WithRemoteImage: () => (
    <AppImageBackground
      source={{ uri: 'https://picsum.photos/seed/cosmos-w3/200/120' }}
      style={fixtureStyles.box}
      contentFit='cover'
    >
      <View style={fixtureStyles.label} pointerEvents='none'>
        <Typography variant='caption' weight='semibold'>
          Overlay
        </Typography>
      </View>
    </AppImageBackground>
  ),
};
