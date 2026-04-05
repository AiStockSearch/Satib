import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { s } from '@/utils/scale';
import { CtaButton } from '../CtaButton';

export type FiltersActionButtonProps = {
  label: string;
  activeCount?: number;
  onPress: () => void;
  testID?: string;
};

export const FiltersActionButton = memo(function FiltersActionButton({
  label,
  activeCount = 0,
  onPress,
  testID = 'filters-action-button',
}: FiltersActionButtonProps) {
  return (
    <View style={{ position: 'relative', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
      <View>
        <CtaButton label={label} onPress={onPress}
          testID={testID}
          variant='neutralSolid'
          leftSlot={<SymbolView name={{ ios: 'slider.horizontal.3', android: 'tune', web: 'tune' }} size={s(16)} tintColor='#fff' />}
          size='m'
        />
        {activeCount > 0 ? (
          <View style={styles.badge} accessibilityElementsHidden>
            <Typography variant='span' weight='bold' style={styles.badgeText}>
              {String(activeCount)}
            </Typography>
          </View>
        ) : null}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  button: {
    flex: 0.4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s(6),
    height: s(38),
    paddingHorizontal: s(12),
    backgroundColor: '#3A3A3C',
    borderRadius: s(12),
    position: 'relative',
  },
  label: {
    color: '#fff',
    fontSize: s(14),
    fontWeight: '600',
    lineHeight: s(16),
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -4,
    minWidth: s(18),
    height: s(18),
    borderRadius: s(999),
    backgroundColor: '#FF3B30',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(4),
  },
  badgeText: {
    color: '#fff',
    fontSize: s(10),
  },
});

