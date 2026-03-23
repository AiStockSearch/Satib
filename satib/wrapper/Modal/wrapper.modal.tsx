import React from 'react';
import { Dimensions, KeyboardAvoidingView, Pressable, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ModalScrollContext } from './provider.modal';
import { useModalStyles } from './styles';
import { ModalGestureClose } from './wrapper.gesture';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';

export const ModalWrapper = ({
  children,
  onClose,
  visible,
  withCenter = false,
  backgroundColor = '#f2f2f3',
  bottomSheet = false,
  useScrollView,
}: {
  children: React.ReactNode;
  onClose: () => void;
  visible: boolean;
  backgroundColor?: string;
  withCenter?: boolean;
  bottomSheet?: boolean;
  useScrollView?: boolean;
}) => {
  const insets = useSafeAreaInsets();
  const styles = useModalStyles();
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();
  const scrollRef = React.useRef<ScrollView | null>(null);
  const isCenteredMode = withCenter && !bottomSheet;
  const dynamicStyles = React.useMemo(
    () =>
      StyleSheet.create({
        centeredModal: {
          marginTop: insets.top * 2,
        },
      }),
    [insets.top],
  );

  const scrollToY = React.useCallback((targetY: number) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTo({
      y: Math.max(0, targetY),
      animated: true,
    });
  }, []);

  React.useEffect(() => {
    if (!visible) return;
    hideBottomTabs();

    return () => {
      showBottomTabs();
    };
  }, [hideBottomTabs, showBottomTabs, visible]);

  if (!visible) return null;
  /**
   * Centered mode defaults to content-fit (no ScrollView) to prevent
   * full-height stretching for compact content. Long centered content can
   * still opt-in with `useScrollView={true}`.
   */
  const shouldUseScrollView = useScrollView ?? (isCenteredMode ? false : !bottomSheet);

  const content = (
    <KeyboardAvoidingView behavior="padding" keyboardVerticalOffset={insets.top}>
      <StatusBar barStyle="light-content" />
      <ModalScrollContext.Provider value={{ scrollToY }}>
        {shouldUseScrollView ? (
          <ScrollView
            testID='modal-wrapper-scrollview'
            ref={scrollRef}
            scrollEnabled={!bottomSheet}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              styles.scrollContent,
              isCenteredMode && styles.centeredScrollContent,
              { backgroundColor },
            ]}
          >
            <Animated.View
              entering={FadeIn}
              exiting={FadeOut}
              style={[styles.container, isCenteredMode && styles.centeredContainer, withCenter && dynamicStyles.centeredModal]}
            >
              {children}
            </Animated.View>
          </ScrollView>
        ) : (
          <Animated.View
            testID='modal-wrapper-nonscroll'
            entering={FadeIn}
            exiting={FadeOut}
            style={[
              styles.container,
              styles.nonScrollContent,
              isCenteredMode && styles.centeredContainer,
              { backgroundColor },
              withCenter && dynamicStyles.centeredModal,
            ]}
          >
            {children}
          </Animated.View>
        )}
      </ModalScrollContext.Provider>
    </KeyboardAvoidingView>
  );

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.root}>
      <View style={[styles.overlay, withCenter && styles.withCenterContext]}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        {bottomSheet ? (
          <ModalGestureClose onClose={onClose}>{content}</ModalGestureClose>
        ) : (
          content
        )}
      </View>
    </Animated.View>
  );
};


