import React, { useMemo } from 'react';
import { Trans } from '@lingui/react/macro';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';


import { NOT_FOUND_FOOTER_LINKS } from '@/constants/NotFoundFooterLinks';
import type { AppRestyleTheme } from '@/theme';
import { LegalFooterView } from './LegalFooterView';
import { useNavigationLinks } from './useNavigationLinks';
import { useCustomText } from './useCustomText';
import { createLegalFooterStyles } from './createLegalFooterStyles';

export const colors = {
  footerLink: {
    background: '#F7F7F7',
    text: '#969DA3',
    link: '#969DA3',
  }
}

function LegalFooterConnected(props: any) {
  const insets = useSafeAreaInsets();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createLegalFooterStyles(), [theme.colors]);
  const telegramItem = NOT_FOUND_FOOTER_LINKS.find((x) => x.key === 'telegram');
  const instagramItem = NOT_FOUND_FOOTER_LINKS.find((x) => x.key === 'instagram');
  const { onPressPrivacyPolicy, onPressUserAgreement, onPressPublicOffer } = useNavigationLinks();
  const customText = useCustomText();
  return (
    <LegalFooterView
      {...props}
      customText={customText}
      onPressPrivacyPolicy={onPressPrivacyPolicy}
      onPressUserAgreement={onPressUserAgreement}
      onPressPublicOffer={onPressPublicOffer}
      telegramItem={telegramItem}
      instagramItem={instagramItem}
      styles={styles}
      insets={insets}
    />
  );

}

export const LegalFooter = LegalFooterConnected;