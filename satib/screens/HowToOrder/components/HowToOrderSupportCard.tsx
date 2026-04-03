import { useTheme } from '@shopify/restyle';
import React, { useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import type { AppRestyleTheme } from '@/theme/restyleTheme';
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
  const { colors } = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        card: { backgroundColor: colors.howToOrderSupportCardWash },
        title: { color: colors.staticInfoTextPrimary },
        description: { color: colors.staticInfoTextSecondary },
        button: { backgroundColor: colors.staticInfoScreenCanvas },
        buttonLabel: { color: colors.staticInfoTextSecondary },
      }),
    [colors]
  );
  return (
    <AppImageBackground
      source={{ uri: supportImageUri }}
      style={[styles.supportCard, themed.card]}
      imageStyle={styles.supportCardImage}
      contentFit='cover'
    >
      <Typography variant='h1' family='inter' weight='semibold' style={[styles.supportTitle, themed.title]}>
        {title}
      </Typography>

      <Typography variant='button' family='inter' weight='regular' style={[styles.supportDescription, themed.description]}>
        {description}
      </Typography>

      <Pressable accessibilityRole='button' style={[styles.supportButton, themed.button]} testID='how-to-order-support-button'>
        <Typography variant='button' family='inter' weight='medium' style={themed.buttonLabel}>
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
  },
  supportCardImage: {
    borderRadius: ms(10),
    opacity: 0.16,
  },
  supportTitle: {
    textAlign: 'center',
    marginBottom: vs(10),
  },
  supportDescription: {
    textAlign: 'center',
    lineHeight: vs(22),
    marginBottom: vs(14),
  },
  supportButton: {
    minWidth: s(200),
    height: vs(40),
    borderRadius: ms(8),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(16),
  },
});
