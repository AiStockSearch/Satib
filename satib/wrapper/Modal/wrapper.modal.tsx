import React from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { useTheme } from '@shopify/restyle';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { AppRestyleTheme } from '@/theme';
import { bottomTabsAcquireHidden, bottomTabsReleaseHidden } from '@/utils/bottomTabsVisibilityLock';

import { ModalScrollContext } from './provider.modal';
import { useModalStyles } from './styles';
import { ModalGestureClose } from './wrapper.gesture';

export const ModalWrapper = ({
  children,
  onClose,
  visible,
  onShow,
  withCenter = false,
  backgroundColor: backgroundColorProp,
  bottomSheet = false,
  useScrollView,
}: {
  children: React.ReactNode;
  onClose: () => void;
  visible: boolean;
  /**
   * Вызывается один раз на mount модалки (когда `visible=true`).
   * Удобно для сценариев "смонтировали → стартанули async/лоадер/аналитику".
   */
  onShow?: () => void;
  /** По умолчанию — `modalSheetCanvasBg` из Crystal-темы. */
  backgroundColor?: string;
  withCenter?: boolean;
  bottomSheet?: boolean;
  useScrollView?: boolean;
}) => {
  const theme = useTheme<AppRestyleTheme>();
  /** `transparent` давал просвет до дефолтного белого ScrollView/KAV — в dark шит должен быть темным. */
  const backgroundColor =
    !backgroundColorProp || backgroundColorProp === 'transparent'
      ? theme.colors.modalSheetCanvasBg
      : backgroundColorProp;
  const insets = useSafeAreaInsets();
  const styles = useModalStyles();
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
    bottomTabsAcquireHidden();

    return () => {
      bottomTabsReleaseHidden();
    };
  }, [visible]);

  React.useEffect(() => {
    if (!visible) return;
    onShow?.();
  }, [onShow, visible]);

  if (!visible) return null;
  /**
   * Centered mode defaults to content-fit (no ScrollView) to prevent
   * full-height stretching for compact content. Long centered content can
   * still opt-in with `useScrollView={true}`.
   */
  const shouldUseScrollView = useScrollView ?? (isCenteredMode ? false : !bottomSheet);

  const content = (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={insets.top}
      style={bottomSheet ? { backgroundColor } : undefined}
    >
      <StatusBar barStyle="light-content" />
      <ModalScrollContext.Provider value={{ scrollToY }}>
        {shouldUseScrollView ? (
          <ScrollView
            testID='modal-wrapper-scrollview'
            ref={scrollRef}
            style={{ backgroundColor }}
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


