import React from 'react';


export const MODAL_CONTEXT_KEY = 'modalContext';
export const MODAL_SET_VISIBLE_KEY = 'SET_VISIBLE';
export const MODAL_SET_UNVISIBLE_KEY = 'SET_UNVISIBLE';
export const INITIAL_MODAL_CONTEXT = {
  visible: false,
  context: null,
};

export type ModalVisibleState = {
  visible: boolean;
  context: Record<string, unknown> | null;
};

export type ModalVisibleAction = { type: typeof MODAL_CONTEXT_KEY; context: Record<string, unknown> | null; } |
{ type: typeof MODAL_SET_VISIBLE_KEY; visible: boolean; context?: Record<string, unknown> | null; } |
{ type: typeof MODAL_SET_UNVISIBLE_KEY; };

export const useModalVisible = () => {
  const [state, dispatch] = React.useReducer(
    (s: ModalVisibleState, action: ModalVisibleAction): ModalVisibleState => {
      switch (action.type) {
        case MODAL_CONTEXT_KEY:
          return { ...s, context: action.context ?? null };
        case MODAL_SET_VISIBLE_KEY:
          return { ...s, visible: action.visible, context: action.context ?? s.context };
        case MODAL_SET_UNVISIBLE_KEY:
          return { ...s, visible: false, context: null };
        default:
          return s;
      }
    },
    INITIAL_MODAL_CONTEXT as ModalVisibleState
  );

  const show = React.useCallback((context?: Record<string, unknown> | null) => {
    dispatch({ type: MODAL_SET_VISIBLE_KEY, visible: true, context: context ?? null });
  }, []);

  const hide = React.useCallback(() => {
    dispatch({ type: MODAL_SET_UNVISIBLE_KEY });
  }, []);

  const setContext = React.useCallback((context: Record<string, unknown> | null) => {
    dispatch({ type: MODAL_CONTEXT_KEY, context });
  }, []);

  return {
    visible: state.visible,
    context: state.context,
    show,
    hide,
    setContext,
  };
};
