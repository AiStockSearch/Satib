import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { PaidServicesMainTabId } from '../../domain/paidServicesTabId';

export type PaidServicesHubTabsProps = {
  active: PaidServicesMainTabId;
  packagesLabel: string;
  promotionLabel: string;
  onChange: (tab: PaidServicesMainTabId) => void;
};

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: s(8),
      marginBottom: vs(12),
      paddingHorizontal: s(16),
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

export const PaidServicesHubTabs = memo(function PaidServicesHubTabs({
  active,
  packagesLabel,
  promotionLabel,
  onChange,
}: PaidServicesHubTabsProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.row} testID='paid-services-hub-tabs'>
      <Pressable
        accessibilityRole='tab'
        accessibilityState={{ selected: active === 'packages' }}
        style={[styles.tab, active === 'packages' && styles.tabActive]}
        onPress={() => onChange('packages')}
        testID='paid-services-tab-packages'
      >
        <Typography variant='caption' weight='semibold' style={active === 'packages' ? styles.labelActive : styles.label}>
          {packagesLabel}
        </Typography>
      </Pressable>
      <Pressable
        accessibilityRole='tab'
        accessibilityState={{ selected: active === 'promotion' }}
        style={[styles.tab, active === 'promotion' && styles.tabActive]}
        onPress={() => onChange('promotion')}
        testID='paid-services-tab-promotion'
      >
        <Typography variant='caption' weight='semibold' style={active === 'promotion' ? styles.labelActive : styles.label}>
          {promotionLabel}
        </Typography>
      </Pressable>
    </View>
  );
});
