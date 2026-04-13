import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader';
import { s, vs } from '@/utils/scale';

export type PaidServicesPromotionAdSelectViewProps = {
  screenBg: string;
  title: string;
  packageId: string;
  promotionDraftSummary: string;
  mockSuccessLabel: string;
  onPressBack: () => void;
  onPressMockSuccess: () => void;
};

export const PaidServicesPromotionAdSelectView = memo(function PaidServicesPromotionAdSelectView({
  screenBg,
  title,
  packageId,
  promotionDraftSummary,
  mockSuccessLabel,
  onPressBack,
  onPressMockSuccess,
}: PaidServicesPromotionAdSelectViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const themed = useMemo(
    () =>
      StyleSheet.create({
        screen: { backgroundColor: screenBg },
        muted: { color: theme.colors.foregroundSubdued },
      }),
    [screenBg, theme.colors.foregroundSubdued],
  );

  return (
    <View style={[styles.root, themed.screen]} testID='paid-services-ad-select-screen'>
      <AppHeader variant='light' title={title} canGoBack onPressBack={onPressBack} />
      <View style={styles.content}>
        <Typography variant='body'>{packageId}</Typography>
        <Typography variant='caption' style={[styles.draft, themed.muted]} testID='paid-services-ad-select-draft'>
          {promotionDraftSummary}
        </Typography>
        <CtaButton
          testID='paid-services-ad-select-mock-success'
          label={mockSuccessLabel}
          onPress={onPressMockSuccess}
          variant='tertiarySolid'
          size='m'
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: s(20),
    paddingTop: vs(16),
    gap: vs(12),
  },
  draft: {
    marginTop: vs(4),
  },
});
