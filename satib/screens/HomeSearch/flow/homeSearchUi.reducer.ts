import type { HomeSearchUiPhase } from './homeSearchUi.schema';

/**
 * Зеркало графа `createHomeSearchUiSchema` для локального UI без движка:
 * строки запроса и `selectedSortId` живут здесь (динамические payload).
 *
 * Фаза `phase` должна совпадать с событиями, которые connected шлёт в FSM при миграции на `useMachine`.
 */

export type HomeSearchUiReducerState = {
  phase: HomeSearchUiPhase;
  queryDraft: string;
  submittedQuery: string;
  selectedSortId: string | null;
  sortModalOpen: boolean;
  hasSubmittedNonEmptyQuery: boolean;
};

export function initialHomeSearchUiReducerState(
  seed?: Partial<Pick<HomeSearchUiReducerState, 'queryDraft' | 'submittedQuery'>>,
): HomeSearchUiReducerState {
  const q = seed?.submittedQuery ?? seed?.queryDraft ?? '';
  return {
    phase: 'initial',
    queryDraft: seed?.queryDraft ?? q,
    submittedQuery: seed?.submittedQuery ?? q,
    selectedSortId: null,
    sortModalOpen: false,
    hasSubmittedNonEmptyQuery: false,
  };
}

export type HomeSearchUiReducerAction =
  | { type: 'COMMIT_TEXT_SEARCH'; draft: string; submittedTrimmed: string }
  | { type: 'COMMIT_STRUCTURAL_ONLY' }
  | { type: 'ADS_SESSION_READY' }
  | { type: 'ADS_REFRESH_STARTED' }
  | { type: 'RESET_SCREEN' }
  | { type: 'OPEN_SORT_MODAL' }
  | { type: 'CLOSE_SORT_MODAL' }
  | { type: 'PICK_SORT_APPLIED'; sortId: string }
  | { type: 'SET_QUERY_DRAFT'; draft: string };

export function reduceHomeSearchUi(
  state: HomeSearchUiReducerState,
  action: HomeSearchUiReducerAction,
): HomeSearchUiReducerState {
  switch (action.type) {
    case 'SET_QUERY_DRAFT':
      return { ...state, queryDraft: action.draft };

    case 'OPEN_SORT_MODAL':
      return { ...state, sortModalOpen: true };

    case 'CLOSE_SORT_MODAL':
      return { ...state, sortModalOpen: false };

    case 'PICK_SORT_APPLIED':
      return { ...state, selectedSortId: action.sortId, sortModalOpen: false };

    case 'RESET_SCREEN':
      return {
        ...initialHomeSearchUiReducerState(),
        queryDraft: '',
        submittedQuery: '',
      };

    case 'COMMIT_TEXT_SEARCH': {
      const hasNonEmpty = action.submittedTrimmed.length > 0;
      return {
        ...state,
        phase: 'pending',
        queryDraft: action.draft,
        submittedQuery: action.submittedTrimmed,
        hasSubmittedNonEmptyQuery: hasNonEmpty,
      };
    }

    case 'COMMIT_STRUCTURAL_ONLY':
      return { ...state, phase: 'pending' };

    case 'ADS_SESSION_READY':
      if (state.phase === 'pending') {
        return { ...state, phase: 'ready' };
      }
      if (state.phase === 'ready') {
        return state;
      }
      return state;

    case 'ADS_REFRESH_STARTED':
      if (state.phase === 'ready') {
        return { ...state, phase: 'pending' };
      }
      if (state.phase === 'pending') {
        return state;
      }
      return state;
  }
}
