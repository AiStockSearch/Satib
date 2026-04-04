import React, { useMemo } from 'react';
import { Trans } from '@lingui/react/macro';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';

import { ComponentPressableSocialIcon } from '@/components/ExternalLink';
import { Typography } from '@/components/Typography';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AppStackParamList } from '@/navigation/types';

import { APP_ROUTER } from '@/constants/ROUTER';
import { NOT_FOUND_FOOTER_LINKS } from '@/constants/NotFoundFooterLinks';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

function createLegalFooterStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    footer: {
      backgroundColor: colors.legalFooterCanvasBg,
      paddingHorizontal: s(16),
      paddingTop: vs(50),
      paddingBottom: vs(50),
      position: 'relative',
    },
    footerText: {
      color: colors.legalFooterMutedText,
      lineHeight: vs(14),
    },
    footerTextParagraph: {
      marginTop: vs(10),
    },
    footerLink: {
      textDecorationLine: 'underline',
      color: colors.legalFooterMutedText,
    },
    socialRow: {
      position: 'absolute',
      left: s(16),
      bottom: vs(18),
      flexDirection: 'row',
      gap: s(12),
    },
  });
}

export function LegalFooter() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const insets = useSafeAreaInsets();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createLegalFooterStyles(theme.colors), [theme.colors]);
  const telegramItem = NOT_FOUND_FOOTER_LINKS.find((x) => x.key === 'telegram');
  const instagramItem = NOT_FOUND_FOOTER_LINKS.find((x) => x.key === 'instagram');

  const onPressPrivacyPolicy = () => {
    navigation.navigate(APP_ROUTER.Policy, { variant: 'privacy' });
  };
  const onPressUserAgreement = () => {
    navigation.navigate(APP_ROUTER.Policy, { variant: 'terms' });
  };
  const onPressPublicOffer = () => {
    navigation.navigate(APP_ROUTER.Policy, { variant: 'offer' });
  };

  return (
    <View style={styles.footer}>
      <View style={{ gap: vs(14) }}>
        <View>
          <Typography variant='caption' weight='regular' family='inter' style={styles.footerText}>
            <Trans>Satib — онлайн-платформа объявлений.</Trans>
          </Typography>
          <Typography variant='caption' weight='regular' family='inter' style={styles.footerText}>
            <Trans>© Satib, 2026. Все права защищены.</Trans>
          </Typography>
        </View>

        <Typography
          variant='caption'
          weight='regular'
          family='inter'
          style={[styles.footerText, styles.footerTextParagraph]}
        >
          <Trans>Используя сервис Satib, вы принимаете условия </Trans>
          <Typography
            onPress={onPressUserAgreement}
            variant='caption'
            weight='regular'
            family='inter'
            style={styles.footerLink}
          >
            <Trans>Пользовательского соглашения</Trans>
          </Typography>
          <Trans> и </Trans>
          <Typography
            onPress={onPressPrivacyPolicy}
            variant='caption'
            weight='regular'
            family='inter'
            style={styles.footerLink}
          >
            <Trans>Политики конфиденциальности.</Trans>
          </Typography>
        </Typography>

        <Typography variant='caption' weight='regular' family='inter' style={styles.footerText}>
          <Trans>
            Размещая объявления и оплачивая услуги на платформе Satib, пользователь принимает{' '}
          </Trans>
          <Typography
            onPress={onPressPublicOffer}
            variant='caption'
            weight='regular'
            family='inter'
            style={styles.footerLink}
          >
            <Trans>условия публичной оферты.</Trans>
          </Typography>
        </Typography>

        <Typography variant='caption' weight='regular' family='inter' style={styles.footerText}>
          <Trans>Satib использует рекомендательные технологии для улучшения качества сервиса</Trans>
        </Typography>
      </View>

      <View style={styles.socialRow}>
        {telegramItem && telegramItem.href && (
          <ComponentPressableSocialIcon
            href={telegramItem.href}
            icon={telegramItem.icon}
            overlayIcon={telegramItem.overlayIcon}
            testID={telegramItem.testID}
          />
        )}
        {instagramItem && instagramItem.href && (
          <ComponentPressableSocialIcon
            href={instagramItem.href}
            icon={instagramItem.icon}
            overlayIcon={instagramItem.overlayIcon}
            testID={instagramItem.testID}
          />
        )}
      </View>
      <View style={{ height: insets.bottom + vs(30) }} />
    </View>
  );
}
