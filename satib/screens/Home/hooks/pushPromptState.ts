export type PushPromptState = {
  /** Индекс в `staging.items` (новые пуши — в начале списка). */
  activeIndex: number;
  /** Увеличиваем после изменений MMKV, чтобы перечитать снимок в `useMemo`. */
  stagingEpoch: number;
  /** Id, на которых пользователь побывал в пейджере (локальный «просмотр» до mark-read). */
  previewSeenIds: Record<string, true>;
};

export type PushPromptAction =
  | { type: 'rehydrate' }
  | { type: 'pagerPrev' }
  | { type: 'pagerNext'; itemCount: number }
  | { type: 'clampIndex'; itemCount: number }
  | { type: 'markPreviewSeen'; id: string }
  | { type: 'prunePreviewSeen'; ids: string[] };

export const initialPushPromptState: PushPromptState = {
  activeIndex: 0,
  stagingEpoch: 0,
  previewSeenIds: {},
};

export function pushPromptReducer(state: PushPromptState, action: PushPromptAction): PushPromptState {
  switch (action.type) {
    case 'rehydrate':
      return {
        activeIndex: 0,
        stagingEpoch: state.stagingEpoch + 1,
        previewSeenIds: {},
      };
    case 'pagerPrev':
      return { ...state, activeIndex: Math.max(0, state.activeIndex - 1) };
    case 'pagerNext': {
      const max = Math.max(0, action.itemCount - 1);
      return { ...state, activeIndex: Math.min(max, state.activeIndex + 1) };
    }
    case 'clampIndex': {
      if (action.itemCount <= 0) return state;
      const max = action.itemCount - 1;
      return state.activeIndex > max ? { ...state, activeIndex: max } : state;
    }
    case 'markPreviewSeen': {
      if (state.previewSeenIds[action.id]) return state;
      return { ...state, previewSeenIds: { ...state.previewSeenIds, [action.id]: true } };
    }
    case 'prunePreviewSeen': {
      const next: Record<string, true> = {};
      for (const id of action.ids) {
        if (state.previewSeenIds[id]) next[id] = true;
      }
      return { ...state, previewSeenIds: next };
    }
    default:
      return state;
  }
}

