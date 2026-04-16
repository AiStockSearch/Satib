import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { LinearGradient } from 'expo-linear-gradient';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

type HelpSupportEntryCardProps = {
  title: string;
  description: string;
  ctaLabel: string;
  onPressCta: () => void;
};

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    container: {
      marginHorizontal: s(16),
      borderRadius: s(12),
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      backgroundColor: colors.backgroundSurface,
      paddingHorizontal: s(18),
      paddingVertical: vs(18),
      gap: vs(16),
      overflow: 'hidden',
    },
    content: {
      gap: vs(8),
      alignItems: 'center',
    },
    title: {
      color: colors.foregroundRegular,
      textAlign: 'center',
    },
    description: {
      color: colors.foregroundSubdued,
      textAlign: 'center',
      lineHeight: vs(18),
      fontSize: 12,
    },
    background: {
      ...StyleSheet.absoluteFillObject,
    },
  });
}

export const HelpSupportEntryCard = memo(function HelpSupportEntryCard({
  title,
  description,
  ctaLabel,
  onPressCta,
}: HelpSupportEntryCardProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  const gradient = useMemo(
    () => [theme.colors.chatSupportCardGradientStart, theme.colors.chatSupportCardGradientEnd] as const,
    [theme.colors.chatSupportCardGradientEnd, theme.colors.chatSupportCardGradientStart]
  );

  return (
    <View style={styles.container} testID='help-support-entry-card'>
      <LinearGradient colors={gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.background} />
      <View style={styles.content}>
        <Typography variant='body' weight='semibold' style={styles.title}>
          {title}
        </Typography>
        <Typography variant='body' style={styles.description}>
          {description}
        </Typography>
      </View>
      <CtaButton
        testID='help-support-entry-cta'
        label={ctaLabel}
        onPress={onPressCta}
        variant='primarySolid'
        fullWidth
      />
    </View>
  );
});
