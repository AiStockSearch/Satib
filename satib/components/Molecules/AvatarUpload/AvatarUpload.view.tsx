import React, { memo, useMemo } from 'react';
import { ActivityIndicator, Modal, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { ms, s } from '@/utils/scale';

import type { AvatarUploadViewProps } from './AvatarUpload.types';

export const AvatarUploadView = memo(function AvatarUploadView({
  size,
  uri,
  isPicking,
  isSourceModalVisible,
  testID,
  overlayBg,
  bg,
  ring,
  overlaySvgXml,
  onPressOverlay,
  onCloseSourceModal,
  onPickFromCamera,
  onPickFromGallery,
}: AvatarUploadViewProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  const themed = useMemo(
    () =>
      StyleSheet.create({
        loadingOverlay: {
          ...StyleSheet.absoluteFillObject,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.avatarUploadImageLoadingScrim,
        },
        modalBackdrop: {
          flex: 1,
          justifyContent: 'center',
          paddingHorizontal: s(16),
          backgroundColor: colors.avatarUploadPickerBackdrop,
        },
        modalCard: {
          borderRadius: ms(14),
          padding: s(12),
          gap: s(8),
          backgroundColor: colors.avatarUploadPickerCard,
        },
        modalCloseText: {
          color: colors.avatarUploadPickerLink,
        },
        modalAction: {
          minHeight: s(48),
          borderRadius: ms(10),
          justifyContent: 'center',
          paddingHorizontal: s(14),
          backgroundColor: colors.avatarUploadPickerRow,
        },
      }),
    [
      colors.avatarUploadImageLoadingScrim,
      colors.avatarUploadPickerBackdrop,
      colors.avatarUploadPickerCard,
      colors.avatarUploadPickerLink,
      colors.avatarUploadPickerRow,
    ]
  );

  return (
    <>
      <View style={[styles.wrap, { width: size, height: size, }]}>
        <View style={[styles.circle, { backgroundColor: bg, borderColor: ring, width: size, height: size }]}>
          {uri ? (
            <AppImage source={{ uri }} containerStyle={styles.image} imageStyle={styles.image} contentFit='cover' />
          ) : (
            <View style={styles.placeholderInner} testID='settings-avatar-placeholder'>
              <Typography variant='span' weight='semibold' style={styles.placeholderLabel}>
                Фото
              </Typography>
            </View>
          )}

          {isPicking ? (
            <View style={themed.loadingOverlay}>
              <ActivityIndicator />
            </View>
          ) : null}
        </View>

        <Pressable
          disabled={isPicking}
          onPress={onPressOverlay}
          accessibilityRole='button'
          accessibilityLabel='Изменить аватар'
          testID={testID}
          style={({ pressed }) => [
            styles.overlayBtn,
            {
              backgroundColor: overlayBg,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
          hitSlop={ms(6)}
        >
          <SvgXml xml={overlaySvgXml} width={s(26)} height={s(26)} />
        </Pressable>
      </View>

      <Modal
        transparent
        animationType='fade'
        visible={isSourceModalVisible}
        onRequestClose={onCloseSourceModal}
      >
        <Pressable style={themed.modalBackdrop} onPress={onCloseSourceModal}>
          <Pressable style={themed.modalCard} onPress={() => undefined}>
            <Pressable style={styles.modalCloseRow} onPress={onCloseSourceModal}>
              <Typography variant='body' weight='regular' style={themed.modalCloseText}>
                Закрыть
              </Typography>
            </Pressable>

            <Pressable style={themed.modalAction} onPress={onPickFromCamera}>
              <Typography variant='body' weight='regular'>
                Камера
              </Typography>
            </Pressable>

            <Pressable style={themed.modalAction} onPress={onPickFromGallery}>
              <Typography variant='body' weight='regular'>
                Библиотека фотографий
              </Typography>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
});

const styles = StyleSheet.create({
  wrap: {
    position: 'relative',
  },
  circle: {
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderLabel: {
    opacity: 0.35,
  },
  overlayBtn: {
    position: 'absolute',
    right: -s(2),
    bottom: -s(2),
    width: s(28),
    height: s(28),
    borderRadius: ms(28),
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCloseRow: {
    alignSelf: 'flex-end',
    paddingVertical: s(4),
  },
});
