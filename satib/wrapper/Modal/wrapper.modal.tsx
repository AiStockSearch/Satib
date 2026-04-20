import React from 'react';
import { Pressable, ScrollView, StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { useTheme } from '@shopify/restyle';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { AppRestyleTheme } from '@/theme';
import { bottomTabsAcquireHidden, bottomTabsReleaseHidden } from '@/utils/bottomTabsVisibilityLock';

import { modalChromeCenteredOverlayMarginTop } from './modalChrome.compute';
import type { ModalChromeExtras } from './modalChrome.types';
import { ModalChromeProvider } from './provider.modalChrome';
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
  flattenBottomCorners = false,
  useScrollView,
  /** Доп. отступы и подсказки для `useModalChrome()` внутри модалки. */
  modalChrome,
}: {
  children: React.ReactNode;
  onClose: () => void;
  visible: boolean;
  /**
   * Один раз на каждое **открытие** модалки: переход `visible` с `false` на `true`.
   * Не вызывается при ре-рендере родителя, пока модалка остаётся открытой (в т.ч. при смене ссылки на колбэк).
   */
  onShow?: () => void;
  /** По умолчанию — `modalSheetCanvasBg` из Crystal-темы. */
  backgroundColor?: string;
  withCenter?: boolean;
  bottomSheet?: boolean;
  flattenBottomCorners?: boolean;
  useScrollView?: boolean;
  modalChrome?: ModalChromeExtras;
}) => {
  const colorScheme = useColorScheme();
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
  const chromeVariant = bottomSheet ? 'bottomSheet' : isCenteredMode ? 'centered' : 'fullscreen';
  const dynamicStyles = React.useMemo(
    () =>
      StyleSheet.create({
        centeredModal: {
          marginTop: modalChromeCenteredOverlayMarginTop(insets),
        },
      }),
    [insets],
  );

  const scrollToY = React.useCallback((targetY: number) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTo({
      y: Math.max(0, targetY),
      animated: true,
    });
  }, []);

  const scrollCtxValue = React.useMemo(() => ({ scrollToY }), [scrollToY]);

  const onShowRef = React.useRef(onShow);
  React.useEffect(() => {
    onShowRef.current = onShow;
  }, [onShow]);

  const wasVisibleRef = React.useRef(false);
  React.useEffect(() => {
    if (!visible) return;
    bottomTabsAcquireHidden();

    return () => {
      bottomTabsReleaseHidden();
    };
  }, [visible]);

  React.useEffect(() => {
    if (visible) {
      if (!wasVisibleRef.current) {
        onShowRef.current?.();
      }
      wasVisibleRef.current = true;
    } else {
      wasVisibleRef.current = false;
    }
  }, [visible]);

  const statusBarBarStyle =
    colorScheme === 'dark' ? 'light-content' : bottomSheet ? 'light-content' : 'dark-content';

  const scrollSurfaceStyles = React.useMemo(
    () =>
      StyleSheet.create({
        scrollView: { backgroundColor },
        contentBg: { backgroundColor },
      }),
    [backgroundColor],
  );

  if (!visible) return null;
  /**
   * Centered mode defaults to content-fit (no ScrollView) to prevent
   * full-height stretching for compact content. Long centered content can
   * still opt-in with `useScrollView={true}`.
   */
  const shouldUseScrollView = useScrollView ?? (isCenteredMode ? false : !bottomSheet);

  const content = (
      <ModalChromeProvider variant={chromeVariant} insets={insets} extras={modalChrome}>
        <ModalScrollContext.Provider value={scrollCtxValue}>
          {shouldUseScrollView ? (
            <ScrollView
              testID='modal-wrapper-scrollview'
              ref={scrollRef}
              style={scrollSurfaceStyles.scrollView}
              scrollEnabled={!bottomSheet}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={[
                styles.scrollContent,
                isCenteredMode && styles.centeredScrollContent,
                scrollSurfaceStyles.contentBg,
              ]}
            >
              <Animated.View
                entering={FadeIn}
                exiting={FadeOut}
                style={[
                  styles.container,
                  flattenBottomCorners && styles.bottomSheetContainer,
                  isCenteredMode && styles.centeredContainer,
                  withCenter && dynamicStyles.centeredModal,
                ]}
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
                flattenBottomCorners && styles.bottomSheetContainer,
                styles.nonScrollContent,
                isCenteredMode && styles.centeredContainer,
                withCenter && dynamicStyles.centeredModal,
              ]}
            >
              {children}
            </Animated.View>
          )}
        </ModalScrollContext.Provider>
      </ModalChromeProvider>
  );

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.root}>
      <View style={[styles.overlay, withCenter && styles.withCenterContext]}>
        <Pressable testID='modal-wrapper-backdrop' style={styles.backdrop} onPress={onClose} />
        <StatusBar barStyle={statusBarBarStyle} />
        {bottomSheet ? (
          <ModalGestureClose onClose={onClose} flattenBottomCorners={flattenBottomCorners}>
            {content}
          </ModalGestureClose>
        ) : (
          content
        )}
      </View>
    </Animated.View>
  );
};


