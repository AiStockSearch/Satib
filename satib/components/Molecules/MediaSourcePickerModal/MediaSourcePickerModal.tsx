import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { Modal, Pressable, StyleSheet } from 'react-native';

import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import type { AppRestyleTheme } from '@/theme';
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
          backgroundColor: colorsConstants.avatarUploadPickerBackdrop,
        },
        card: {
          width: '92%',
          borderRadius: ms(18),
          padding: s(12),
          gap: s(8),
          backgroundColor: colorsConstants.footerLink.background,
          borderWidth: 1,
          borderColor: colorsConstants.mainColor.background,
        },
        closeRow: {
          alignSelf: 'flex-end',
          paddingVertical: s(4),
        },
        closeText: {
          color: colorsConstants.external.text,
          fontSize: ms(14),
          lineHeight: ms(16),
        },
        action: {
          minHeight: s(48),
          borderRadius: ms(10),
          justifyContent: 'center',
          paddingHorizontal: s(14),
          backgroundColor: colorsConstants.mainColor.background,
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
                  <Typography weight='medium' style={{
                    color: colorsConstants.mainColor.text,
                    fontSize: ms(16),
                  }}>{copy.cameraLabel}</Typography>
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
                  <Typography weight='medium' style={{
                    color: colorsConstants.mainColor.text,
                    fontSize: ms(16),
                  }}>{copy.galleryLabel}</Typography>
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
                  <Typography style={{
                    color: colorsConstants.mainColor.text,
                    fontSize: ms(16),
                  }}>{copy.videoCameraLabel}</Typography>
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
                  <Typography style={{
                    color: colorsConstants.mainColor.text,
                    fontSize: ms(16),
                  }}>{copy.videoGalleryLabel}</Typography>
                </Pressable>
              ) : null}
            </>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
});

