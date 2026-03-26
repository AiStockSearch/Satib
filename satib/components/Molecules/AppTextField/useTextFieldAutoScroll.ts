import { useCallback, useMemo, useRef } from 'react';

export type TextFieldAutoScrollMode = 'sectionList' | 'flatList' | 'scrollView' | 'none';

type FieldId = string;

type SectionListMeta = { mode: 'sectionList'; sectionIndex: number; itemIndex: number };
type FlatListMeta = { mode: 'flatList'; itemIndex: number };
type ScrollViewMeta = { mode: 'scrollView'; y: number };
type NoneMeta = { mode: 'none' };

export type TextFieldScrollMeta = SectionListMeta | FlatListMeta | ScrollViewMeta | NoneMeta;

export type TextFieldAutoScroller =
  | {
      mode: 'sectionList';
      scrollToLocation: (p: {
        sectionIndex: number;
        itemIndex: number;
        viewPosition?: number;
        animated?: boolean;
      }) => void;
    }
  | {
      mode: 'flatList';
      scrollToIndex: (p: { index: number; viewPosition?: number; animated?: boolean }) => void;
    }
  | {
      mode: 'scrollView';
      scrollTo: (p: { y: number; animated?: boolean }) => void;
    }
  | { mode: 'none' };

export function useTextFieldAutoScroll(args: {
  scroller: TextFieldAutoScroller;
  viewPosition?: number;
}) {
  const { scroller, viewPosition = 0.25 } = args;
  const metaById = useRef<Record<FieldId, TextFieldScrollMeta>>({});

  const registerField = useCallback((id: FieldId, meta: TextFieldScrollMeta) => {
    metaById.current[id] = meta;
  }, []);

  const onFieldFocus = useCallback(
    (id: FieldId) => {
      const meta = metaById.current[id];
      if (!meta) return;

      if (scroller.mode === 'none') return;

      if (scroller.mode === 'sectionList' && meta.mode === 'sectionList') {
        scroller.scrollToLocation({
          sectionIndex: meta.sectionIndex,
          itemIndex: meta.itemIndex,
          viewPosition,
          animated: true,
        });
        return;
      }

      if (scroller.mode === 'flatList' && meta.mode === 'flatList') {
        scroller.scrollToIndex({
          index: meta.itemIndex,
          viewPosition,
          animated: true,
        });
        return;
      }

      if (scroller.mode === 'scrollView' && meta.mode === 'scrollView') {
        scroller.scrollTo({ y: meta.y, animated: true });
      }
    },
    [scroller, viewPosition],
  );

  return useMemo(
    () => ({
      registerField,
      onFieldFocus,
    }),
    [onFieldFocus, registerField],
  );
}

