import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { useTheme } from '@shopify/restyle';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { IMAGE_HELP } from '@/constants/favorites';
import { colors as colorsConstants } from '@/constants/Colors';
/* eslint-disable lingui/no-unlocalized-strings */

export type HelpViewProps = {
  title: string;
  heading: string;
  description: string;
  supportCta?: string;
  faqCta?: string;
  onPressBack: () => void;
  onPressSupport?: () => void;
  onPressFaq?: () => void;
};

export type HelpViewBlockProps = Pick<
  HelpViewProps,
  'heading' | 'description' | 'supportCta' | 'faqCta' | 'onPressSupport' | 'onPressFaq'
>;

const NOOP_HANDLER = () => {};

function createHelpStyles() {
  return StyleSheet.create({
    content: {
      paddingHorizontal: s(16),
      paddingTop: vs(24),
    },
    card: {
      borderRadius: s(12),
      borderWidth: s(1),
      borderColor: colorsConstants.footerLink.background,
      backgroundColor: colorsConstants.mainColor.background,
      paddingHorizontal: s(16),
      paddingVertical: vs(20),
      alignItems: 'center',
      position: 'relative',
      height: vs(413),
    },
    iconCircle: {
      width: s(56),
      height: s(56),
      borderRadius: s(28),
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: vs(14),
    },
    heading: {
      color: colorsConstants.mainColor.text,
      textAlign: 'center',
      fontSize: ms(20),
      lineHeight: vs(26),
    },
    description: {
      marginTop: vs(8),
      color: colorsConstants.mainColor.text,
      textAlign: 'center',
      fontSize: ms(14),
      lineHeight: vs(16),
      marginBottom: vs(16),
      fontWeight: '400',
    },
    gradientBackground: {
      position: 'absolute',
      top: vs(0),
      left: s(0),
      right: s(0),
      bottom: vs(0),
      borderRadius: s(12),
    },
    cardContent: {
      position: 'absolute',
      top: vs(0),
      left: s(0),
      right: s(0),
      bottom: vs(0),
      alignItems: 'center',
      justifyContent: 'center',
      padding: s(20),
    },
    ctaWrap: {
      gap: vs(10),
    },
  });
}

export const HelpViewBlock = ({
  heading,
  description,
  supportCta,
  faqCta,
  onPressSupport,
  onPressFaq,
}: HelpViewBlockProps) => {
  const styles = useMemo(() => createHelpStyles(), []);

  return (
    <View style={styles.content}>
      <View style={styles.card}>
        <LinearGradient
          colors={[colorsConstants.linearGradient.start, colorsConstants.linearGradient.end]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.gradientBackground}
        />
        <View style={styles.cardContent}>
          <View style={styles.iconCircle}>
            <Image source={IMAGE_HELP} />
          </View>
          <Typography weight='semibold' style={styles.heading}>
            {heading}
          </Typography>
          <Typography weight='regular' style={styles.description}>
            {description}
          </Typography>
          <View style={styles.ctaWrap}>
            {supportCta && (
              <CtaButton
                size='s'
                label={supportCta}
                variant='modalSecondary'
                onPress={onPressSupport ?? NOOP_HANDLER}
                disabled={!onPressSupport}
                testID='help-support-cta'
              />
            )}
            {faqCta && (
              <CtaButton
                size='s'
                label={faqCta}
                variant='modalSecondary'
                onPress={onPressFaq ?? NOOP_HANDLER}
                disabled={!onPressFaq}
                testID='help-faq-cta'
              />
            )}
          </View>
        </View>
      </View>
    </View>
  );
};
