import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';
import { ModalWrapper } from '@/wrapper/Modal/wrapper.modal';
import { Typography } from '@/components/Typography';
import { ModalButtonRow } from '@/components/Molecules/Modal/ModalButtonRow';
import type { GeoPermissionModalProps } from './GeoPermissionModal.types';

export const GeoPermissionModal = memo(function GeoPermissionModal({
  visible,
  title,
  description,
  primaryLabel,
  secondaryLabel,
  onAllow,
  onSkip,
  onClose,
  loading = false,
  testIDPrefix = 'geo-permission-modal',
}: GeoPermissionModalProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        sheet: {
          width: '100%',
          paddingHorizontal: s(16),
          paddingTop: vs(10),
          paddingBottom: vs(12),
        },
        title: { color: colors.foregroundRegular, marginBottom: vs(6) },
        description: { color: colors.foregroundRegular, opacity: 0.75, marginBottom: vs(14) },
        buttonsWrap: { marginTop: vs(6) },
        card: {
          borderRadius: ms(16),
          backgroundColor: colors.settingsCardSurface,
          padding: s(14),
        },
      }),
    [colors]
  );

  return (
    <ModalWrapper visible={visible} onClose={onClose} bottomSheet>
      <View style={styles.sheet} testID={`${testIDPrefix}.root`}>
        <View style={styles.card}>
          <Typography variant='title' weight='medium' style={styles.title}>
            {title}
          </Typography>
          <Typography variant='body' style={styles.description}>
            {description}
          </Typography>

          <View style={styles.buttonsWrap}>
            <ModalButtonRow
              primary={{
                label: primaryLabel,
                onPress: onAllow,
                testID: `${testIDPrefix}.allow`,
                disabled: loading,
                variant: 'primary',
                size: 'md',
              }}
              secondary={{
                label: secondaryLabel,
                onPress: onSkip,
                testID: `${testIDPrefix}.skip`,
                disabled: loading,
                variant: 'secondary',
                size: 'md',
              }}
            />
          </View>
        </View>
      </View>
    </ModalWrapper>
  );
});

