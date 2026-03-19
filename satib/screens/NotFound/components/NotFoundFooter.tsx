import React from 'react';
import { Trans } from '@lingui/react/macro';
import { StyleSheet, View } from 'react-native';

import { ComponentPressableSocialIcon } from '@/components/ExternalLink';
import { Typography } from '@/components/Typography';
import { NOT_FOUND_FOOTER_LINKS } from '@/constants/NotFoundFooterLinks';
import { ms, s, vs } from '@/utils/scale';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function NotFoundFooter() {
  const insets=useSafeAreaInsets();
  const telegramItem = NOT_FOUND_FOOTER_LINKS.find((x) => x.key === 'telegram');
  const instagramItem = NOT_FOUND_FOOTER_LINKS.find((x) => x.key === 'instagram');

  return (
    <View style={styles.footer}>
      <View style={styles.footerTextBlock}>
        <Typography variant='caption' weight='regular' family='inter' style={styles.footerText}>
          <Trans>Satib — онлайн-платформа объявлений.</Trans>
        </Typography>
        <Typography variant='caption' weight='regular' family='inter' style={styles.footerText}>
          <Trans>© Satib, 2026. Все права защищены.</Trans>
        </Typography>

        <Typography
          variant='caption'
          weight='regular'
          family='inter'
          style={[styles.footerText, styles.footerTextParagraph]}
        >
          <Trans>Используя сервис Satib, вы принимаете условия </Trans>
          <Typography
            variant='caption'
            weight='regular'
            family='inter'
            style={styles.footerLink}
          >
            <Trans>Пользовательского соглашения</Trans>
          </Typography>
          <Trans> и </Trans>
          <Typography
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
        {telegramItem && telegramItem.href && <ComponentPressableSocialIcon href={telegramItem.href} icon={telegramItem.icon} overlayIcon={telegramItem.overlayIcon} testID={telegramItem.testID} />}
        {instagramItem && instagramItem.href && <ComponentPressableSocialIcon href={instagramItem.href} icon={instagramItem.icon} overlayIcon={instagramItem.overlayIcon} testID={instagramItem.testID} />}

      </View>
      <View style={{height:insets.bottom+vs(30)}} />
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#f7f7f7',
    paddingHorizontal: s(16),
    paddingTop: vs(40),
    paddingBottom: vs(28),
    position: 'relative',
  },
  footerTextBlock: {
    paddingRight: s(92),
  },
  footerText: {
    color: '#969da3',
    lineHeight: vs(20),
  },
  footerTextParagraph: {
    marginTop: vs(10),
  },
  footerLink: {
    textDecorationLine: 'underline',
    color: '#969da3',
  },
  socialRow: {
    position: 'absolute',
    left: s(16),
    bottom: vs(18),
    flexDirection: 'row',
    gap: s(12),
  },
  socialIconCircle: {
    width: s(44),
    height: s(44),
    borderRadius: ms(16),
    overflow: 'hidden',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialInstagram: {
    width: s(44),
    height: vs(44),
    resizeMode: 'contain',
  },
  socialTelegram: {
    width: s(44),
    height: vs(44),
    resizeMode: 'contain',
  },
  socialTelegramOverlay: {
    position: 'absolute',
    width: '56%',
    height: '54%',
    left: '25%',
    top: '18%',
    resizeMode: 'contain',
  },
});

