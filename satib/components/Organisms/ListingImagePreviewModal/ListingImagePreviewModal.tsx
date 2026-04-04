import React, { memo, useEffect, useMemo } from 'react';
import { Modal, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';
import { Image } from 'expo-image';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

const SPRING = { damping: 22, stiffness: 220 };

type Props = {
  imageUri: string | null;
  onRequestClose: () => void;
  closeLabel: string;
};

export const ListingImagePreviewModal = memo(function ListingImagePreviewModal({
  imageUri,
  onRequestClose,
  closeLabel,
}: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const { width: winW, height: winH } = useWindowDimensions();

  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);
  const rotation = useSharedValue(0);
  const savedRotation = useSharedValue(0);

  useEffect(() => {
    if (!imageUri) return;
    scale.value = 1;
    savedScale.value = 1;
    translateX.value = 0;
    translateY.value = 0;
    savedTranslateX.value = 0;
    savedTranslateY.value = 0;
    rotation.value = 0;
    savedRotation.value = 0;
  }, [imageUri]);

  const pinchGesture = useMemo(
    () =>
      Gesture.Pinch()
        .onUpdate((e) => {
          scale.value = savedScale.value * e.scale;
        })
        .onEnd(() => {
          savedScale.value = scale.value;
          if (scale.value < 1) {
            scale.value = withSpring(1, SPRING);
            savedScale.value = 1;
          }
          if (scale.value > 6) {
            scale.value = withSpring(6, SPRING);
            savedScale.value = 6;
          }
        }),
    []
  );

  const rotationGesture = useMemo(
    () =>
      Gesture.Rotation()
        .onUpdate((e) => {
          rotation.value = savedRotation.value + e.rotation;
        })
        .onEnd(() => {
          savedRotation.value = rotation.value;
        }),
    []
  );

  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .onUpdate((e) => {
          translateX.value = savedTranslateX.value + e.translationX;
          translateY.value = savedTranslateY.value + e.translationY;
        })
        .onEnd(() => {
          savedTranslateX.value = translateX.value;
          savedTranslateY.value = translateY.value;
          if (scale.value <= 1.02) {
            translateX.value = withSpring(0, SPRING);
            translateY.value = withSpring(0, SPRING);
            savedTranslateX.value = 0;
            savedTranslateY.value = 0;
          }
        }),
    []
  );

  const doubleTap = useMemo(
    () =>
      Gesture.Tap()
        .numberOfTaps(2)
        .onEnd(() => {
          scale.value = withSpring(1, SPRING);
          savedScale.value = 1;
          translateX.value = withSpring(0, SPRING);
          translateY.value = withSpring(0, SPRING);
          savedTranslateX.value = 0;
          savedTranslateY.value = 0;
          rotation.value = withSpring(0, SPRING);
          savedRotation.value = 0;
        }),
    []
  );

  const composed = useMemo(
    () => Gesture.Simultaneous(Gesture.Simultaneous(pinchGesture, rotationGesture, panGesture), doubleTap),
    [doubleTap, panGesture, pinchGesture, rotationGesture]
  );

  const imageBoxStyle = useAnimatedStyle(
    () => ({
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
        { rotate: `${rotation.value}rad` },
      ],
    }),
    []
  );

  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: {
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.92)',
          justifyContent: 'center',
        },
        closeBtn: {
          position: 'absolute',
          right: s(12) + insets.right,
          top: vs(8) + insets.top,
          zIndex: 2,
          paddingHorizontal: s(14),
          paddingVertical: vs(8),
          borderRadius: s(12),
          backgroundColor: 'rgba(255,255,255,0.14)',
        },
        closeLabel: {
          color: theme.colors.modalButtonPrimaryLabel,
          fontSize: s(15),
        },
        gestureBox: {
          width: winW,
          height: winH * 0.82,
          alignSelf: 'center',
          justifyContent: 'center',
          alignItems: 'center',
        },
        imageWrap: {
          width: winW * 0.94,
          height: winH * 0.75,
        },
        image: {
          width: '100%',
          height: '100%',
        },
      }),
    [insets.right, insets.top, theme.colors.modalButtonPrimaryLabel, winH, winW]
  );

  if (!imageUri) return null;

  return (
    <Modal
      visible
      animationType='fade'
      transparent
      onRequestClose={onRequestClose}
      presentationStyle='fullScreen'
      statusBarTranslucent
    >
      <GestureHandlerRootView style={styles.root}>
        <Pressable
          style={styles.closeBtn}
          onPress={onRequestClose}
          accessibilityRole='button'
          accessibilityLabel={closeLabel}
          testID='listing-image-preview-close'
        >
          <Typography weight='semibold' style={styles.closeLabel}>
            {closeLabel}
          </Typography>
        </Pressable>
        <GestureDetector gesture={composed}>
          <Animated.View style={[styles.gestureBox, imageBoxStyle]}>
            <View style={styles.imageWrap}>
              <Image
                source={{ uri: imageUri, headers: { Accept: 'image/*' } }}
                style={styles.image}
                contentFit='contain'
                cachePolicy='memory-disk'
                accessibilityIgnoresInvertColors
              />
            </View>
          </Animated.View>
        </GestureDetector>
      </GestureHandlerRootView>
    </Modal>
  );
});
