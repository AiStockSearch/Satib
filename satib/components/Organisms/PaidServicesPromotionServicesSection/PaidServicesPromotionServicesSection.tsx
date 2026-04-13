import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import PaidServicesPromoBanner from '@/assets/images/image-promo';
import { AppTextField } from '@/components/Molecules/AppTextField';
import { Typography } from '@/components/Typography';
import { PaidServicesPromotionServiceRow } from '@/screens/PaidServicesPromotion/components/PaidServicesPromotionServiceRow';
import type { AppRestyleTheme } from '@/theme';
import { ms, s } from '@/utils/scale';

import { createPaidServicesPromotionServicesSectionStyles } from './PaidServicesPromotionServicesSection.styles';
import type { PaidServicesPromotionServicesSectionProps } from './PaidServicesPromotionServicesSection.types';

const PROMO_BANNER_VIEWBOX_W = 323;
const PROMO_BANNER_VIEWBOX_H = 55;

export const PaidServicesPromotionServicesSection = memo(function PaidServicesPromotionServicesSection(
  props: PaidServicesPromotionServicesSectionProps,
) {
  const theme = useTheme<AppRestyleTheme>();
  const { width: windowWidth } = useWindowDimensions();

  const styles = useMemo(() => createPaidServicesPromotionServicesSectionStyles(theme.colors), [theme.colors]);

  const promoBannerSize = useMemo(() => {
    const screenGutter = s(16) * 2;
    const cardPadding = s(12) * 2;
    const maxW = Math.max(0, windowWidth - screenGutter - cardPadding);
    const bannerW = Math.min(maxW, ms(PROMO_BANNER_VIEWBOX_W));
    const bannerH = (bannerW * PROMO_BANNER_VIEWBOX_H) / PROMO_BANNER_VIEWBOX_W;
    return { width: bannerW, height: bannerH };
  }, [windowWidth]);

  return (
    <>
      <Typography weight='semibold' style={styles.sectionTitle}>
        {props.sectionTitle}
      </Typography>
      <View style={styles.card}>
        {props.serviceRows.map((row, idx) => (
          <View key={row.key}>
            <PaidServicesPromotionServiceRow row={row} onToggle={(value) => props.onToggleService(row.key, value)} />
            {row.key === 'top' && row.enabled ? (
              <View style={styles.topEnabledBlock}>
                <AppTextField
                  testID='paid-services-promotion-top-days-trigger'
                  label={props.topDaysLabel}
                  value={props.topDaysValueLabel}
                  onChangeText={props.onOpenTopDaysModal}
                  mode='picker'
                  placeholder={props.topDaysValueLabel}
                  placeholderTextColor={theme.colors.foregroundSubdued}
                  inputRowStyle={styles.topDaysRow}
                  onPress={props.onOpenTopDaysModal}
                />
                <View style={styles.promoBanner}>
                  <SvgXml
                    xml={PaidServicesPromoBanner}
                    width={promoBannerSize.width}
                    height={promoBannerSize.height}
                  />
                </View>
              </View>
            ) : null}
            {idx < props.serviceRows.length - 1 ? <View style={styles.rowDivider} /> : null}
          </View>
        ))}
      </View>
    </>
  );
});
