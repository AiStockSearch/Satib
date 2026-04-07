import React, { memo, useMemo } from 'react';
import { Modal, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { Typography } from '@/components/Typography';
import { ms, s } from '@/utils/scale';

import type { MediaSourcePickerModalProps } from './MediaSourcePickerModal.types';

export const MediaSourcePickerModal = memo(function MediaSourcePickerModal({
  copy,
  sourceModal,
  onClose,
  onPickPhotoCamera,
  onPickPhotoGallery,
  onPickVideoCamera,
  onPickVideoGallery,
  testIDPrefix = 'media-source-picker',
}: MediaSourcePickerModalProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        backdrop: {
          flex: 1,
          justifyContent: 'flex-end',
          backgroundColor: colors.avatarUploadPickerBackdrop,
        },
        card: {
          borderTopLeftRadius: ms(18),
          borderTopRightRadius: ms(18),
          padding: s(12),
          gap: s(8),
          backgroundColor: colors.avatarUploadPickerCard,
        },
        closeRow: {
          alignSelf: 'flex-end',
          paddingVertical: s(4),
        },
        closeText: {
          color: colors.avatarUploadPickerLink,
        },
        action: {
          minHeight: s(48),
          borderRadius: ms(10),
          justifyContent: 'center',
          paddingHorizontal: s(14),
          backgroundColor: colors.avatarUploadPickerRow,
        },
      }),
    [colors],
  );

  return (
    <Modal transparent animationType="fade" visible={sourceModal.visible} onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} testID={`${testIDPrefix}.backdrop`}>
        <Pressable style={styles.card} onPress={() => undefined} testID={`${testIDPrefix}.card`}>
          <Pressable
            style={styles.closeRow}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel={copy.closeLabel}
            testID={`${testIDPrefix}.close`}
          >
            <Typography style={styles.closeText}>{copy.closeLabel}</Typography>
          </Pressable>

          {sourceModal.kind === 'photo' ? (
            <>
              <Pressable
                style={styles.action}
                onPress={onPickPhotoCamera}
                accessibilityRole="button"
                accessibilityLabel={copy.cameraLabel}
                testID={`${testIDPrefix}.photo.camera`}
              >
                <Typography>{copy.cameraLabel}</Typography>
              </Pressable>
              <Pressable
                style={styles.action}
                onPress={onPickPhotoGallery}
                accessibilityRole="button"
                accessibilityLabel={copy.galleryLabel}
                testID={`${testIDPrefix}.photo.gallery`}
              >
                <Typography>{copy.galleryLabel}</Typography>
              </Pressable>
            </>
          ) : (
            <>
              <Pressable
                style={styles.action}
                onPress={onPickVideoCamera}
                accessibilityRole="button"
                accessibilityLabel={copy.videoCameraLabel}
                testID={`${testIDPrefix}.video.camera`}
              >
                <Typography>{copy.videoCameraLabel}</Typography>
              </Pressable>
              <Pressable
                style={styles.action}
                onPress={onPickVideoGallery}
                accessibilityRole="button"
                accessibilityLabel={copy.videoGalleryLabel}
                testID={`${testIDPrefix}.video.gallery`}
              >
                <Typography>{copy.videoGalleryLabel}</Typography>
              </Pressable>
            </>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
});

