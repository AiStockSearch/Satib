import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { ms, s, vs } from '@/utils/scale';

import type { ModalHeaderProps } from './types';

const DEFAULT_CLOSE_LABEL = 'Закрыть';

export function ModalAppHeader({
  title,
  subtitle,
  showCloseButton = true,
  closeLabel = DEFAULT_CLOSE_LABEL,
  onClose,
  testIDPrefix,
}: ModalHeaderProps) {
  const closeVisible = showCloseButton && typeof onClose === 'function';

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Typography weight='bold' style={styles.title}>
          {title}
        </Typography>
        {closeVisible ? (
          <Pressable
            testID={testIDPrefix ? `${testIDPrefix}-close-button` : undefined}
            hitSlop={12}
            style={styles.closeButton}
            onPress={onClose}
          >
            <Typography variant='body' weight='semibold' style={styles.closeText}>
              {closeLabel}
            </Typography>
          </Pressable>
        ) : null}
      </View>
      {subtitle ? (
        <Typography style={styles.subtitle}>
          {subtitle}
        </Typography>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: vs(10),
    paddingTop: vs(2),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: s(8),
  },
  closeButton: {
    marginLeft: s(8),
    paddingHorizontal: s(4),
    paddingVertical: vs(4),
  },
  closeText: {
    color: '#4ea6e9',
    fontSize: ms(12),
  },
  title: {
    color: '#22252d',
    fontSize: ms(18),
    flex: 1,
  },
  subtitle: {
    marginTop: vs(4),
    color: '#6a6d75',
    fontSize: ms(13),
  },
});
