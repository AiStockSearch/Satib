import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { AppHeader } from '@/wrapper/AppHeader';
import { useTheme } from '@shopify/restyle';
import { LinearGradient } from 'expo-linear-gradient';
import { memo, useMemo } from 'react';
import { Image, StyleSheet, View } from 'react-native';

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
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: vs(14),
    },
    heading: {
      color: colors.figmaTextPrimary,
      textAlign: 'center',
      fontSize: ms(20),
      lineHeight: vs(26),
    },
    description: {
      marginTop: vs(8),
      color: colors.figmaTextSecondary,
      textAlign: 'center',
      fontSize: ms(14),
      lineHeight: vs(16),
      marginBottom: vs(16),
      fontWeight: '400',
    },
    ctaPrimary: {
      marginTop: vs(18),
      width: '100%',
      minHeight: vs(44),
      borderRadius: s(10),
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
        <View style={[styles.card, { position: 'relative', height: vs(413) }]}>
          <LinearGradient
            colors={['#F5E0C1', '#91CAF2']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              borderRadius: s(12),
            }}
          />
          <View style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20
          }}>
            <View style={styles.iconCircle}>
              <Image source={require('./image.png')} />
            </View>
            <Typography weight='semibold' style={styles.heading}>
              {heading}
            </Typography>
            <Typography weight='regular' style={styles.description}>
              {description}
            </Typography>
            <View style={{ gap: vs(10) }}>
              <CtaButton
                size='s'
                label={supportCta}
                variant="modalSecondary"
                onPress={onPressSupport}
              />
              <CtaButton
                size='s'
                label={faqCta}
                variant="modalSecondary"
                onPress={onPressFaq}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
});
