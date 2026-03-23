import type { ModalScrollContextValue } from '@/wrapper/Modal/provider.modal';
import React, { useState } from 'react';
import { type StyleProp, LayoutChangeEvent, View } from 'react-native';
import type { ViewStyle } from 'react-native/Libraries/StyleSheet/StyleSheetTypes';
import { useModalScroll } from './provider.modal';

export const ModalScrolGetContext = ({
  children, containerStyle, onLayout,
}: {
  children: (scrollContext: ModalScrollContextValue | null, y: number) => React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  onLayout?: (event: LayoutChangeEvent) => void;
}) => {
  const scrollContext = useModalScroll();
  const [y, setY] = useState(0);

  return (
    <View
      style={containerStyle}
      onLayout={(e) => {
        setY(e.nativeEvent.layout.y);
        onLayout?.(e);
      }}
    >
      {children(scrollContext ?? null, y)}
    </View>
  );
};
