import React, { memo } from 'react';
import { ActivityIndicator, Image, Modal, Pressable, StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { Typography } from '@/components/Typography';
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
  return (
    <>
      <View style={[styles.wrap, { width: size, height: size }]}>
        <View style={[styles.circle, { backgroundColor: bg, borderColor: ring, width: size, height: size }]}>
          {uri ? (
            <Image source={{ uri }} style={styles.image} resizeMode='cover' />
          ) : (
            <View style={styles.placeholderInner} testID='settings-avatar-placeholder'>
              <Typography variant='span' weight='semibold' style={{ opacity: 0.35 }}>
                Фото
              </Typography>
            </View>
          )}

          {isPicking ? (
            <View style={[styles.loadingOverlay, { backgroundColor: 'rgba(0,0,0,0.18)' }]}>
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
        <Pressable style={styles.modalBackdrop} onPress={onCloseSourceModal}>
          <Pressable style={styles.modalCard} onPress={() => undefined}>
            <Pressable style={styles.modalCloseRow} onPress={onCloseSourceModal}>
              <Typography variant='body' weight='regular' style={styles.modalCloseText}>
                Закрыть
              </Typography>
            </Pressable>

            <Pressable style={styles.modalAction} onPress={onPickFromCamera}>
              <Typography variant='body' weight='regular'>
                Камера
              </Typography>
            </Pressable>

            <Pressable style={styles.modalAction} onPress={onPickFromGallery}>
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
  loadingOverlay: {
    alignItems: 'center',
    justifyContent: 'center',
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
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.18)',
    justifyContent: 'center',
    paddingHorizontal: s(16),
  },
  modalCard: {
    backgroundColor: '#F7F7F7',
    borderRadius: ms(14),
    padding: s(12),
    gap: s(8),
  },
  modalCloseRow: {
    alignSelf: 'flex-end',
    paddingVertical: s(4),
  },
  modalCloseText: {
    color: '#4BAEEA',
  },
  modalAction: {
    minHeight: s(48),
    borderRadius: ms(10),
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    paddingHorizontal: s(14),
  },
});

