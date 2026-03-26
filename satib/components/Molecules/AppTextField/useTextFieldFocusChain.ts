import { useCallback, useMemo, useRef } from 'react';

import type { AppTextFieldHandle } from './AppTextField.types';

export type TextFieldId = string;

export function useTextFieldFocusChain<TId extends TextFieldId>(orderedIds: readonly TId[]) {
  const refs = useRef<Record<TId, AppTextFieldHandle | null>>({} as Record<TId, AppTextFieldHandle | null>);

  const setRef = useCallback((id: TId) => {
    return (h: AppTextFieldHandle | null) => {
      refs.current[id] = h;
    };
  }, []);

  const focusField = useCallback((id: TId) => {
    refs.current[id]?.focus();
  }, []);

  const focusNext = useCallback(
    (id: TId) => {
      const idx = orderedIds.indexOf(id);
      if (idx < 0) return;
      const next = orderedIds[idx + 1];
      if (!next) return;
      refs.current[next]?.focus();
    },
    [orderedIds],
  );

  const getNextReturnKeyType = useCallback(
    (id: TId) => {
      const idx = orderedIds.indexOf(id);
      const isLast = idx >= 0 && idx === orderedIds.length - 1;
      return isLast ? ('done' as const) : ('next' as const);
    },
    [orderedIds],
  );

  return useMemo(
    () => ({
      setRef,
      focusField,
      focusNext,
      getNextReturnKeyType,
    }),
    [focusField, focusNext, getNextReturnKeyType, setRef],
  );
}

