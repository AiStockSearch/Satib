import React, { memo, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, View, ViewToken, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

type Props = {
  visible: boolean;
  imageUris: string[];
  initialIndex?: number;
  onRequestClose: () => void;
};

const ROTATE_SENSITIVITY = 0.65;
const ROTATE_SPRING = { damping: 30, stiffness: 140 };

export const ListingImageGalleryModal = memo(function ListingImageGalleryModal({
  visible,
  imageUris,
  initialIndex = 0,
  onRequestClose,
}: Props) {
  const { width: winW, height: winH } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList<string> | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const savedRotation = useSharedValue(0);

  const safeImages = useMemo(
    () => imageUris.map((uri) => String(uri ?? '').trim()).filter((uri) => uri.length > 0),
    [imageUris]
  );

  useEffect(() => {
    if (!visible || safeImages.length === 0) return;
    const clamped = Math.max(0, Math.min(initialIndex, safeImages.length - 1));
    setActiveIndex(clamped);
    requestAnimationFrame(() => {
      listRef.current?.scrollToIndex({ index: clamped, animated: false });
    });
  }, [initialIndex, safeImages.length, visible]);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 22, stiffness: 220 });
    savedScale.value = 1;
    rotation.value = withSpring(0, ROTATE_SPRING);
    savedRotation.value = 0;
  }, [activeIndex, rotation, savedRotation, savedScale, scale]);

  const viewabilityConfig = useMemo(() => ({ itemVisiblePercentThreshold: 60 }), []);
  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken<string>[] }) => {
      const first = viewableItems[0];
      if (!first) return;
      const nextIndex = first.index ?? 0;
      setActiveIndex(nextIndex);
    }
  );

  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: {
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.94)',
        },
        closeBtn: {
          position: 'absolute',
          top: insets.top + vs(8),
          right: insets.right + s(8),
          zIndex: 3,
          borderRadius: s(14),
          paddingHorizontal: s(12),
          paddingVertical: vs(6),
          backgroundColor: 'rgba(255,255,255,0.18)',
        },
        closeText: {
          color: '#FFFFFF',
          fontSize: s(12),
          lineHeight: vs(14),
        },
        slide: {
          width: winW,
          height: winH,
          justifyContent: 'center',
          alignItems: 'center',
        },
        imageContainer: {
          width: winW,
          height: winH,
        },
        image: {
          width: '100%',
          height: '100%',
          resizeMode: 'contain',
        },
        pager: {
          position: 'absolute',
          bottom: Math.max(vs(20), insets.bottom + vs(10)),
          alignSelf: 'center',
          paddingHorizontal: s(10),
          paddingVertical: vs(4),
          borderRadius: s(10),
          backgroundColor: 'rgba(255,255,255,0.22)',
        },
        pagerText: {
          color: '#FFFFFF',
          fontSize: s(12),
          lineHeight: vs(14),
        },
      }),
    [insets.bottom, insets.right, insets.top, winH, winW]
  );

  const pinchGesture = useMemo(
    () =>
      Gesture.Pinch()
        .onUpdate((e) => {
          scale.value = savedScale.value * e.scale;
        })
        .onEnd(() => {
          if (scale.value < 1) {
            scale.value = withSpring(1, { damping: 22, stiffness: 220 });
            savedScale.value = 1;
            return;
          }
          if (scale.value > 6) {
            scale.value = withSpring(6, { damping: 22, stiffness: 220 });
            savedScale.value = 6;
            return;
          }
          savedScale.value = scale.value;
        }),
    [savedScale, scale]
  );

  const rotationGesture = useMemo(
    () =>
      Gesture.Rotation()
        .onUpdate((e) => {
          rotation.value = savedRotation.value + e.rotation * ROTATE_SENSITIVITY;
        })
        .onEnd(() => {
          savedRotation.value = rotation.value;
        }),
    [rotation, savedRotation]
  );

  const resetGesture = useMemo(
    () =>
      Gesture.Tap()
        .numberOfTaps(2)
        .onEnd(() => {
          scale.value = withSpring(1, { damping: 22, stiffness: 220 });
          savedScale.value = 1;
          rotation.value = withSpring(0, ROTATE_SPRING);
          savedRotation.value = 0;
        }),
    [rotation, savedRotation, savedScale, scale]
  );

  const composed = useMemo(
    () => Gesture.Simultaneous(Gesture.Simultaneous(pinchGesture, rotationGesture), resetGesture),
    [pinchGesture, resetGesture, rotationGesture]
  );

  const imageAnimatedStyle = useAnimatedStyle(
    () => ({
      transform: [{ scale: scale.value }, { rotate: `${rotation.value}rad` }],
    }),
    [rotation, scale]
  );

  if (!visible || safeImages.length === 0) return null;

  return (
    <Modal
      visible={visible}
      animationType='fade'
      transparent
      statusBarTranslucent
      presentationStyle='fullScreen'
      onRequestClose={onRequestClose}
    >
      <GestureHandlerRootView style={styles.root}>
        <Pressable style={styles.closeBtn} onPress={onRequestClose}>
          <Typography weight='medium' style={styles.closeText}>
            Закрыть
          </Typography>
        </Pressable>
        <FlatList
          ref={listRef}
          data={safeImages}
          keyExtractor={(item, index) => `${item}-${index}`}
          horizontal
          pagingEnabled
          initialNumToRender={1}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.slide}>
              <GestureDetector gesture={composed}>
                <Animated.View style={[styles.imageContainer, imageAnimatedStyle]}>
                  <AppImage source={{ uri: item }}  containerStyle={styles.imageContainer} imageStyle={styles.image} />
                </Animated.View>
              </GestureDetector>
            </View>
          )}
          onViewableItemsChanged={onViewableItemsChanged.current}
          viewabilityConfig={viewabilityConfig}
          getItemLayout={(_, index) => ({ length: winW, offset: winW * index, index })}
        />
        <View style={styles.pager}>
          <Typography weight='medium' style={styles.pagerText}>
            {activeIndex + 1} / {safeImages.length}
          </Typography>
        </View>
      </GestureHandlerRootView>
    </Modal>
  );
});
