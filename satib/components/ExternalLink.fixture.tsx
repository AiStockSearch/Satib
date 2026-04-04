import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { appRestyleThemeLight } from '@/theme/restyleTheme';
import { ms, s, vs } from '@/utils/scale';

import { ExternalLink } from './ExternalLink';

const L = appRestyleThemeLight.colors;

export default {
  Default: () => (
    <View style={styles.wrap}>
      <ExternalLink href='https://example.com' style={styles.link}>
        <Typography style={styles.text} variant='t' weight='bold'>
          Открыть example.com
        </Typography>
      </ExternalLink>
    </View>
  ),
};

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: ms(24),
  },
  link: {
    paddingHorizontal: s(14),
    paddingVertical: vs(10),
    borderRadius: ms(12),
    backgroundColor: L.notificationCardShadow,
  },
  text: {
    color: L.authStubCtaLabel,
  },
});
