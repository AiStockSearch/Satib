import React from 'react';
import type { SharedValue } from 'react-native-reanimated';

/** Порог «скролл в самом верху» для dismiss bottom sheet (см. спеку PaymentsSearchModal). */
export const MODAL_SHEET_SCROLL_TOP_EPSILON = 3;

export type ModalSheetInnerScrollContextValue = SharedValue<number>;

const ModalSheetInnerScrollContext = React.createContext<ModalSheetInnerScrollContextValue | null>(null);

export function ModalSheetInnerScrollProvider({
  scrollOffsetY,
  children,
}: {
  scrollOffsetY: ModalSheetInnerScrollContextValue;
  children: React.ReactNode;
}) {
  return (
    <ModalSheetInnerScrollContext.Provider value={scrollOffsetY}>{children}</ModalSheetInnerScrollContext.Provider>
  );
}

export function useModalSheetInnerScrollOffset(): ModalSheetInnerScrollContextValue {
  const ctx = React.useContext(ModalSheetInnerScrollContext);
  if (!ctx) {
    throw new Error('useModalSheetInnerScrollOffset must be used inside ModalSheetInnerScrollProvider.');
  }
  return ctx;
}

export function useOptionalModalSheetInnerScrollOffset(): ModalSheetInnerScrollContextValue | null {
  return React.useContext(ModalSheetInnerScrollContext);
}
