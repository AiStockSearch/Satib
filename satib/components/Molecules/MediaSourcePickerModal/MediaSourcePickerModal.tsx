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
  disabled = false,
}: MediaSourcePickerModalProps) {
  const { colors } = useTheme<AppRestyleTheme>();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        backdrop: {
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.avatarUploadPickerBackdrop,
        },
        card: {
          width: '92%',
          borderRadius: ms(18),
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
      <Pressable
        style={styles.backdrop}
        onPress={disabled ? undefined : onClose}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={copy.closeLabel}
        accessibilityState={{ disabled }}
        testID={`${testIDPrefix}.backdrop`}
      >
        <Pressable style={styles.card} onPress={() => undefined} testID={`${testIDPrefix}.card`}>
          <Pressable
            style={styles.closeRow}
            onPress={disabled ? undefined : onClose}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityLabel={copy.closeLabel}
            accessibilityState={{ disabled }}
            testID={`${testIDPrefix}.close`}
          >
            <Typography style={styles.closeText}>{copy.closeLabel}</Typography>
          </Pressable>

          {sourceModal.kind === 'photo' ? (
            <>
              {onPickPhotoCamera ? (
                <Pressable
                  style={styles.action}
                  onPress={disabled ? undefined : onPickPhotoCamera}
                  disabled={disabled}
                  accessibilityRole="button"
                  accessibilityLabel={copy.cameraLabel}
                  accessibilityState={{ disabled }}
                  testID={`${testIDPrefix}.photo.camera`}
                >
                  <Typography>{copy.cameraLabel}</Typography>
                </Pressable>
              ) : null}
              {onPickPhotoGallery ? (
                <Pressable
                  style={styles.action}
                  onPress={disabled ? undefined : onPickPhotoGallery}
                  disabled={disabled}
                  accessibilityRole="button"
                  accessibilityLabel={copy.galleryLabel}
                  accessibilityState={{ disabled }}
                  testID={`${testIDPrefix}.photo.gallery`}
                >
                  <Typography>{copy.galleryLabel}</Typography>
                </Pressable>
              ) : null}
            </>
          ) : (
            <>
              {onPickVideoCamera ? (
                <Pressable
                  style={styles.action}
                  onPress={disabled ? undefined : onPickVideoCamera}
                  disabled={disabled}
                  accessibilityRole="button"
                  accessibilityLabel={copy.videoCameraLabel}
                  accessibilityState={{ disabled }}
                  testID={`${testIDPrefix}.video.camera`}
                >
                  <Typography>{copy.videoCameraLabel}</Typography>
                </Pressable>
              ) : null}
              {onPickVideoGallery ? (
                <Pressable
                  style={styles.action}
                  onPress={disabled ? undefined : onPickVideoGallery}
                  disabled={disabled}
                  accessibilityRole="button"
                  accessibilityLabel={copy.videoGalleryLabel}
                  accessibilityState={{ disabled }}
                  testID={`${testIDPrefix}.video.gallery`}
                >
                  <Typography>{copy.videoGalleryLabel}</Typography>
                </Pressable>
              ) : null}
            </>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
});

