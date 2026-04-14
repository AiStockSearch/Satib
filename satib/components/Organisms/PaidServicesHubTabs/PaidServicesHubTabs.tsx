import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { s, vs } from '@/utils/scale';

import type { PaidServicesMainTabId } from '../../../screens/PaidServices/domain/paidServicesTabId';

export type PaidServicesHubTabsProps = {
  active: PaidServicesMainTabId;
  packagesLabel: string;
  promotionLabel: string;
  onChange: (tab: PaidServicesMainTabId) => void;
};

export const PaidServicesHubTabs = memo(function PaidServicesHubTabs({
  active,
  packagesLabel,
  promotionLabel,
  onChange,
}: PaidServicesHubTabsProps) {
  return (
    <View style={styles.row} testID='paid-services-hub-tabs'>
      <CtaButton
        testID='paid-services-tab-packages'
        label={packagesLabel}
        onPress={() => onChange('packages')}
        variant={active === 'packages' ? 'primary' : 'secondary'}
        size='m'
        flex
      />
      <CtaButton
        testID='paid-services-tab-promotion'
        label={promotionLabel}
        onPress={() => onChange('promotion')}
        variant={active === 'promotion' ? 'primary' : 'secondary'}
        size='m'
        flex
      />
    </View>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: s(8),
    marginBottom: vs(12),
    marginTop: vs(12),
  },
});