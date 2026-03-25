import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { AppImageBackground } from '@/components/Molecules/AppImage';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import { supportImageUri } from './HowToOrder.data';

type HowToOrderSupportCardProps = {
  title: string;
  description: string;
  buttonLabel: string;
};

export function HowToOrderSupportCard({ title, description, buttonLabel }: HowToOrderSupportCardProps) {
  return (
    <AppImageBackground
      source={{ uri: supportImageUri }}
      style={styles.supportCard}
      imageStyle={styles.supportCardImage}
      contentFit='cover'
    >
      <Typography variant='h1' family='inter' weight='semibold' style={styles.supportTitle}>
        {title}
      </Typography>

      <Typography variant='button' family='inter' weight='regular' style={styles.supportDescription}>
        {description}
      </Typography>

      <Pressable accessibilityRole='button' style={styles.supportButton} testID='how-to-order-support-button'>
        <Typography variant='button' family='inter' weight='medium' style={styles.supportButtonLabel}>
          {buttonLabel}
        </Typography>
      </Pressable>
    </AppImageBackground>
  );
}

const styles = StyleSheet.create({
  supportCard: {
    marginTop: vs(26),
    marginHorizontal: s(16),
    borderRadius: ms(10),
    paddingHorizontal: s(16),
    paddingVertical: vs(24),
    alignItems: 'center',
    backgroundColor: '#e7f0f7',
  },
  supportCardImage: {
    borderRadius: ms(10),
    opacity: 0.16,
  },
  supportTitle: {
    color: '#232325',
    textAlign: 'center',
    marginBottom: vs(10),
  },
  supportDescription: {
    color: '#45484b',
    textAlign: 'center',
    lineHeight: vs(22),
    marginBottom: vs(14),
  },
  supportButton: {
    minWidth: s(200),
    height: vs(40),
    borderRadius: ms(8),
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(16),
  },
  supportButtonLabel: {
    color: '#45484b',
  },
});
