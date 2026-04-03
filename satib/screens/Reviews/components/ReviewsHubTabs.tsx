import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { AppRestyleTheme } from '@/theme';
import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { ReviewsMyTabId } from '../Reviews.types';

type ReviewsHubTabsProps = {
  active: ReviewsMyTabId;
  incomingLabel: string;
  outgoingLabel: string;
  onChange: (tab: ReviewsMyTabId) => void;
};

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: s(8),
      marginBottom: vs(10),
    },
    tab: {
      flex: 1,
      paddingVertical: vs(10),
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.settingsCardBorder,
      backgroundColor: colors.settingsCardSurface,
    },
    tabActive: {
      backgroundColor: colors.advertisementPromoteCtaBg,
      borderColor: colors.advertisementPromoteCtaBg,
    },
    label: {
      color: colors.profileNameOnCanvas,
    },
    labelActive: {
      color: colors.advertisementPromoteCtaLabel,
    },
  });
}

export const ReviewsHubTabs = memo(function ReviewsHubTabs({
  active,
  incomingLabel,
  outgoingLabel,
  onChange,
}: ReviewsHubTabsProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.row} testID='reviews-hub-tabs'>
      <Pressable
        accessibilityRole='tab'
        accessibilityState={{ selected: active === 'incoming' }}
        style={[styles.tab, active === 'incoming' && styles.tabActive]}
        onPress={() => onChange('incoming')}
        testID='reviews-tab-incoming'
      >
        <Typography variant='caption' weight='semibold' style={active === 'incoming' ? styles.labelActive : styles.label}>
          {incomingLabel}
        </Typography>
      </Pressable>
      <Pressable
        accessibilityRole='tab'
        accessibilityState={{ selected: active === 'outgoing' }}
        style={[styles.tab, active === 'outgoing' && styles.tabActive]}
        onPress={() => onChange('outgoing')}
        testID='reviews-tab-outgoing'
      >
        <Typography variant='caption' weight='semibold' style={active === 'outgoing' ? styles.labelActive : styles.label}>
          {outgoingLabel}
        </Typography>
      </Pressable>
    </View>
  );
});
