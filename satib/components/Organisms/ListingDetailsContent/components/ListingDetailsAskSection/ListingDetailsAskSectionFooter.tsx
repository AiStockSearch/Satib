import React, { memo, useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';

import { createListingDetailsAskSectionStyles } from './ListingDetailsAskSection.styles';

type Props = {
  listingMetaLine: string;
  leaveReviewLabel: string;
  onPressLeaveReview: () => void;
};

export const ListingDetailsAskSectionFooter = memo(function ListingDetailsAskSectionFooter({
  listingMetaLine,
  leaveReviewLabel,
  onPressLeaveReview,
}: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createListingDetailsAskSectionStyles(theme.colors), [theme.colors]);

  return (
    <>
      <Typography variant='caption' style={styles.listingMeta}>{listingMetaLine}</Typography>
      <Pressable
        style={({ pressed }) => [styles.leaveReviewButton, pressed && styles.leaveReviewButtonPressed]}
        onPress={onPressLeaveReview}
        testID='listing-leave-review'
      >
        <View style={styles.leaveReviewContent}>
          <SymbolView name={'square.and.pencil' as any} size={18} tintColor={theme.colors.listingDetailsReportIcon} />
          <Typography variant='body' weight='medium' style={styles.leaveReviewLabel}>{leaveReviewLabel}</Typography>
        </View>
      </Pressable>
    </>
  );
});
