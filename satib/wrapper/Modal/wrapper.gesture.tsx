import React, { useEffect, useMemo } from 'react';
import { Dimensions, Keyboard } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MODAL_SHEET_SCROLL_TOP_EPSILON, ModalSheetInnerScrollProvider } from './context.modalSheetInnerScroll';
import { useModalStyles } from './styles';

const SHEET_VISIBLE_MAX_RATIO = 0.85;
const RESERVED_ABOVE_KEYBOARD = 12;

export const ModalGestureClose = ({ children, onClose }: { children: React.ReactNode; onClose: () => void }) => {
  const styles = useModalStyles();
  const insets = useSafeAreaInsets();
  const translateY = useSharedValue(0);
  const keyboardHeight = useSharedValue(0);
  const innerScrollY = useSharedValue(0);
  const screenHeight = Dimensions.get('window').height;
  const closeThreshold = screenHeight * 0.1;

  const keyboardAnimationDuration = 250;

  useEffect(() => {
    const subShow = Keyboard.addListener('keyboardDidShow', (e) => {
      keyboardHeight.value = withTiming(e.endCoordinates.height, {
        duration: keyboardAnimationDuration,
      });
    });
    const subHide = Keyboard.addListener('keyboardDidHide', () => {
      keyboardHeight.value = withTiming(0, {
        duration: keyboardAnimationDuration,
      });
    });
    return () => {
      subShow.remove();
      subHide.remove();
    };
  }, [keyboardHeight]);

  const topInset = insets.top;

  const bottomSheetAnimatedStyle = useAnimatedStyle(() => {
    const kb = keyboardHeight.value;
    const reservedTop = topInset + RESERVED_ABOVE_KEYBOARD;
    const availableAboveKeyboard = Math.max(120, screenHeight - kb - reservedTop);
    const maxH = Math.min(screenHeight * 0.82, SHEET_VISIBLE_MAX_RATIO * availableAboveKeyboard);

    return {
      transform: [{ translateY: translateY.value - kb }],
      maxHeight: maxH,
    };
  }, [screenHeight, topInset]);

  const panGesture = useMemo(() => {
    return Gesture.Pan()
      .activeOffsetY([-12, 12])
      .failOffsetX([-20, 20])
      .onUpdate((e) => {
        if (innerScrollY.value > MODAL_SHEET_SCROLL_TOP_EPSILON) {
          translateY.value = 0;
          return;
        }
        translateY.value = Math.max(0, e.translationY);
      })
      .onEnd(() => {
        if (innerScrollY.value > MODAL_SHEET_SCROLL_TOP_EPSILON) {
          translateY.value = withSpring(0, { damping: 18, stiffness: 220 });
          return;
        }

        if (translateY.value >= closeThreshold) {
          translateY.value = withTiming(
            screenHeight,
            { duration: 180 },
            (finished) => {
              if (finished) runOnJS(onClose)();
            }
          );
          return;
        }

        translateY.value = withSpring(0, { damping: 18, stiffness: 220 });
      });
  }, [closeThreshold, innerScrollY, onClose, screenHeight, translateY]);

  const container = (
    <Animated.View style={[styles.container, styles.bottomSheet, bottomSheetAnimatedStyle]}>
      <ModalSheetInnerScrollProvider scrollOffsetY={innerScrollY}>{children}</ModalSheetInnerScrollProvider>
    </Animated.View>
  );
  return <GestureDetector gesture={panGesture}>{container}</GestureDetector>;
};
