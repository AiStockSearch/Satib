import { memo, useMemo } from 'react';
import { View } from 'react-native';

import { Typography } from '@/components/Typography';
import { useTheme, type AppRestyleTheme } from '@/theme';

import { PreviewGrowthGlyph } from './previewGrowthGlyph';
import { createPaidServicesPromotionPreviewFooterStyles } from './PaidServicesPromotionPreviewFooter.styles';

export type PaidServicesPromotionPreviewFooterProps = {
  message: string;
};

export const PaidServicesPromotionPreviewFooter = memo(function PaidServicesPromotionPreviewFooter({
  message,
}: PaidServicesPromotionPreviewFooterProps) {
  const theme = useTheme<AppRestyleTheme>();

  const styles = useMemo(
    () =>
      createPaidServicesPromotionPreviewFooterStyles({
        messageColor: theme.colors.foregroundSubdued,
      }),
    [theme.colors.foregroundSubdued],
  );

  return (
    <View style={styles.root} testID='paid-services-promotion-preview-growth-footer'>
      <PreviewGrowthGlyph color={theme.colors.highlightPrimary} />
      <Typography weight='regular' style={styles.message}>
        {message}
      </Typography>
    </View>
  );
});
