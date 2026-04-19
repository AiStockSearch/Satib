import { ComponentPressableSocialIcon } from '@/components/ExternalLink';
import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import { NOT_FOUND_FOOTER_LINKS } from '@/constants/NotFoundFooterLinks';
import { vs } from '@/utils/scale';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createLegalFooterStyles } from './createLegalFooterStyles';
export function LegalFooterView({
  styles, insets, customText, onPressPrivacyPolicy, onPressUserAgreement, onPressPublicOffer, telegramItem, instagramItem,
}: {
  styles: ReturnType<typeof createLegalFooterStyles>;
  insets: ReturnType<typeof useSafeAreaInsets>;
  onPressPrivacyPolicy: () => void;
  onPressUserAgreement: () => void;
  customText: {
    title: string;
    description: string;
    link: string;
    privacyPolicy: string;
    publicOffer: string;
    footerTitle: string;
    footerText: string;
    footerLegalText: string;
  };
  onPressPublicOffer: () => void;
  telegramItem: (typeof NOT_FOUND_FOOTER_LINKS)[0];
  instagramItem: (typeof NOT_FOUND_FOOTER_LINKS)[0];
}) {

  return (
    <View style={styles.footer}>
      <View style={styles.socialRowItem}>
        <View>
          <Typography weight='regular' family='inter' style={styles.footerText}>
            {customText.title}
          </Typography>
          <Typography weight='regular' family='inter' style={styles.footerText}>
            {customText.description}
          </Typography>
        </View>

        <Typography
          weight='regular'
          family='inter'
          style={[styles.footerText, styles.footerTextParagraph]}
        >
          {customText.footerTitle}{' '}
          <Typography
            onPress={onPressUserAgreement}
            weight='regular'
            family='inter'
            style={styles.footerLink}
          >
            {customText.link}
          </Typography>
          {' и '}
          <Typography
            onPress={onPressPrivacyPolicy}
            weight='regular'
            family='inter'
            style={styles.footerLink}
          >
            {customText.privacyPolicy}
          </Typography>
        </Typography>
        <Typography weight='regular' family='inter' style={styles.footerText}>
          {customText.footerText}{' '}
          <Typography
            onPress={onPressPublicOffer}
            weight='regular'
            family='inter'
            style={styles.footerLink}
          >
            {customText.publicOffer}
          </Typography>
        </Typography>
        <Typography weight='regular' family='inter' style={styles.footerText}>
          {customText.footerLegalText}
        </Typography>
      </View>

      <View style={styles.socialRow}>
        {telegramItem && telegramItem.href && (
          <ComponentPressableSocialIcon
            href={telegramItem.href}
            icon={telegramItem.icon}
            overlayIcon={telegramItem.overlayIcon}
            testID={telegramItem.testID} />
        )}
        {instagramItem && instagramItem.href && (
          <ComponentPressableSocialIcon
            href={instagramItem.href}
            icon={instagramItem.icon}
            overlayIcon={instagramItem.overlayIcon}
            testID={instagramItem.testID} />
        )}
      </View>
      <View style={{ height: insets.bottom + vs(30), backgroundColor: colorsConstants.footerLink.background }} />
    </View>
  );
}
