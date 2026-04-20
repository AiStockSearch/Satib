import React, { useEffect } from 'react';
import { Dimensions, Keyboard } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useModalStyles } from './styles';

type ModalGestureCloseProps = {
  children: React.ReactNode;
  onClose: () => void;
  flattenBottomCorners?: boolean;
};

export const ModalGestureClose = ({
  children,
  onClose,
  flattenBottomCorners = false,
}: ModalGestureCloseProps) => {
  const styles = useModalStyles();
  const translateY = useSharedValue(0);
  const keyboardHeight = useSharedValue(0);
  const screenHeight = Dimensions.get('window').height;
  const closeThreshold = screenHeight * 0.1;
  const [state, setState] = React.useState<'default' | 'keyboard'>('default');

  const keyboardAnimationDuration = 250;

  useEffect(() => {
    const subShow = Keyboard.addListener('keyboardDidShow', (e) => {
      keyboardHeight.value = withTiming(e.endCoordinates.height, {
        duration: keyboardAnimationDuration,
      });
      setState('keyboard');
    });
    const subHide = Keyboard.addListener('keyboardDidHide', () => {
      keyboardHeight.value = withTiming(0, {
        duration: keyboardAnimationDuration,
      });
      setState('default');
    });
    return () => {
      subShow.remove();
      subHide.remove();
    };
  }, [keyboardHeight]);

  const bottomSheetAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value - keyboardHeight.value }],
    };
  }, []);

  const panGesture = React.useMemo(() => {
    return Gesture.Pan()
      // Не активируем swipe-close на микро-сдвигах, чтобы не "съедать" обычные tap'ы по кнопкам.
      .activeOffsetY([-12, 12])
      .failOffsetX([-20, 20])
      .onUpdate((e) => {
        translateY.value = Math.max(0, e.translationY);
      })
      .onEnd(() => {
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
  }, [closeThreshold, onClose, screenHeight, translateY]);

  const container = (
    <Animated.View
      style={[
        styles.container,
        flattenBottomCorners && styles.bottomSheetContainer,
        state === 'default' ? {
          maxHeight: Dimensions.get('window').height * 0.72,
        } : {
          maxHeight: Dimensions.get('window').height * 0.52,
        },
        styles.bottomSheet,
        bottomSheetAnimatedStyle,
      ]}
    >
        {children}
    </Animated.View>
  );
  return (
    <GestureDetector gesture={panGesture}>
      {container}
    </GestureDetector>
  );
};
