import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import phonemode from '@/assets/images/phonemode';
import { s, vs } from '@/utils/scale';

export type HelpViewProps = {
  title: string;
  heading: string;
  description: string;
  supportCta: string;
  faqCta: string;
  onPressBack: () => void;
  onPressSupport: () => void;
  onPressFaq: () => void;
};

function createHelpStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.backgroundRegular,
    },
    content: {
      paddingHorizontal: s(16),
      paddingTop: vs(24),
    },
    card: {
      borderRadius: s(12),
      borderWidth: 1,
      borderColor: colors.settingsCardBorder,
      backgroundColor: colors.settingsCardSurface,
      paddingHorizontal: s(16),
      paddingVertical: vs(20),
      alignItems: 'center',
    },
    iconCircle: {
      width: s(56),
      height: s(56),
      borderRadius: s(28),
      backgroundColor: colors.chatSupportIconCircleBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: vs(14),
    },
    heading: {
      color: colors.figmaTextPrimary,
      textAlign: 'center',
    },
    description: {
      marginTop: vs(8),
      color: colors.figmaTextSecondary,
      textAlign: 'center',
      lineHeight: vs(20),
    },
    ctaPrimary: {
      marginTop: vs(18),
      width: '100%',
      minHeight: vs(44),
      borderRadius: s(10),
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: s(16),
    },
    ctaPrimaryLabel: {
      color: colors.backgroundRegular,
    },
    ctaSecondary: {
      marginTop: vs(10),
      width: '100%',
      minHeight: vs(44),
      borderRadius: s(10),
      borderWidth: 1,
      borderColor: colors.settingsCardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: s(16),
    },
    ctaSecondaryLabel: {
      color: colors.figmaTextPrimary,
    },
  });
}

export const HelpView = memo(function HelpView({
  title,
  heading,
  description,
  supportCta,
  faqCta,
  onPressBack,
  onPressSupport,
  onPressFaq,
}: HelpViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createHelpStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.screen}>
      <AppHeader variant='light' title={title} canGoBack onPressBack={onPressBack} />
      <View style={styles.content}>
        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <SvgXml xml={phonemode} width={48} />
          </View>
          <Typography variant='body' weight='semibold' style={styles.heading}>
            {heading}
          </Typography>
          <Typography variant='caption' weight='regular' style={styles.description}>
            {description}
          </Typography>
          <Pressable
            accessibilityRole='button'
            onPress={onPressSupport}
            style={styles.ctaPrimary}
            testID='help-support-button'
          >
            <Typography variant='button' weight='semibold' style={styles.ctaPrimaryLabel}>
              {supportCta}
            </Typography>
          </Pressable>
          <Pressable
            accessibilityRole='button'
            onPress={onPressFaq}
            style={styles.ctaSecondary}
            testID='help-faq-button'
          >
            <Typography variant='button' weight='semibold' style={styles.ctaSecondaryLabel}>
              {faqCta}
            </Typography>
          </Pressable>
        </View>
      </View>
    </View>
  );
});
