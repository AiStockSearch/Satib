import { memo, useMemo } from 'react';
import { View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { SmoothToggleSwitch } from '@/components/Molecules/SmoothToggleSwitch';
import { getModalIcon } from '@/components/Modal/assets';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';

import {
  PAID_SERVICES_PROMOTION_ROW_ICON_TINT,
  PAID_SERVICES_PROMOTION_ROW_MODAL_ICON,
  PAID_SERVICES_PROMOTION_ROW_WASH,
} from './promotionServiceRowVisuals';
import { createPaidServicesPromotionServiceRowStyles } from './PaidServicesPromotionServiceRow.styles';
import type { PaidServicesPromotionServiceRowProps } from './PaidServicesPromotionServiceRow.types';

export const PaidServicesPromotionServiceRow = memo(function PaidServicesPromotionServiceRow({
  row,
  onToggle,
}: PaidServicesPromotionServiceRowProps) {
  const theme = useTheme<AppRestyleTheme>();
  const washKey = PAID_SERVICES_PROMOTION_ROW_WASH[row.key];
  const tintKey = PAID_SERVICES_PROMOTION_ROW_ICON_TINT[row.key];
  const modalIconName = PAID_SERVICES_PROMOTION_ROW_MODAL_ICON[row.key];

  const washColor = theme.colors[washKey] as string;
  const tintColor = theme.colors[tintKey] as string;

  const styles = useMemo(
    () =>
      createPaidServicesPromotionServiceRowStyles({
        iconBoxBackgroundColor: washColor,
        titleColor: theme.colors.foregroundRegular,
        priceColor: theme.colors.foregroundSubdued,
        descriptionColor: theme.colors.foregroundSubdued,
        badgeBackgroundColor: theme.colors.ctaSuccessBg,
        badgeTextColor: theme.colors.ctaSuccessLabel,
      }),
    [theme.colors, washColor],
  );

  const PromotionIcon = useMemo(() => getModalIcon(modalIconName), [modalIconName]);

  return (
    <View style={styles.root}>
      <View style={styles.mainRow}>
        <View style={styles.iconBox}>
          <PromotionIcon size={s(34)} color={tintColor} />
        </View>
        <View style={styles.titleBlock}>
          <View style={styles.titleRow}>
            <Typography weight='regular' style={[styles.titleFlex, styles.titleText]}>
              {row.title}
            </Typography>
            {row.badgeLabel ? (
              <View style={styles.badge} testID={`paid-services-promotion-badge-${row.key}`}>
                <Typography weight='semibold' style={styles.badgeText}>
                  {row.badgeLabel}
                </Typography>
              </View>
            ) : null}
          </View>
          {row.priceLabel ? (
            <Typography weight='semibold' style={styles.price}>
              {row.priceLabel}
            </Typography>
          ) : null}
        </View>
        <View style={styles.switchWrap}>
          <SmoothToggleSwitch
            value={row.enabled}
            onValueChange={onToggle}
            testID={`paid-services-promotion-switch-${row.key}`}
          />
        </View>
      </View>
      <Typography weight='light' style={styles.description}>
        {row.description}
      </Typography>
    </View>
  );
});
