import type { MachineSnapshot, StateMachineSchema } from '@/xstate/types';

/**
 * Черновой UI-контур для HomeSearch под {@link StateMachineSchema}.
 *
 * Разделение ответственности (как в skill satib-fsm-engine-architecture):
 * - **Узлы** (`initial` | `pending` | `ready`) — фаза экрана относительно «сессии» поиска (аналог цепочки
 *   `isInitialState` → `isSearchPending` → `hasCompletedSearchCycle` в connected-слое).
 * - **Сеть / debounce / React Query** не моделируются в `assign`; connected-экран шлёт события
 *   `ADS_SESSION_READY` / `ADS_REFRESH_STARTED` когда инварианты по query совпали с фактами хука.
 * - **Строки запроса** (`queryDraft`, `submittedQuery`) и **selectedSortId** с динамическим значением
 *   в JSON-схеме не переносятся (assign статичен); их держите в `mergeContext`, отдельном state React
 *   или в зеркальном `homeSearchUi.reducer.ts` (тот же каталог).
 *
 * Модалка сортировки: только флаг `sortModalOpen` в контексте схемы; выбор sort id — через reducer/mergeContext.
 */

export type HomeSearchUiPhase = 'initial' | 'pending' | 'ready';

export type HomeSearchUiMachineContext = {
  sortModalOpen: boolean;
  hasSubmittedNonEmptyQuery: boolean;
};

export type HomeSearchUiMachineEvent =
  | 'COMMIT_TEXT_SEARCH'
  | 'COMMIT_STRUCTURAL_ONLY'
  | 'ADS_SESSION_READY'
  | 'ADS_REFRESH_STARTED'
  | 'RESET_SCREEN'
  | 'OPEN_SORT_MODAL'
  | 'CLOSE_SORT_MODAL'
  | 'PICK_SORT_APPLIED';

export const initialHomeSearchUiContext = (): HomeSearchUiMachineContext => ({
  sortModalOpen: false,
  hasSubmittedNonEmptyQuery: false,
});

function sortModalOpenAssign(open: boolean): Pick<HomeSearchUiMachineContext, 'sortModalOpen'> {
  return { sortModalOpen: open };
}

/**
 * Целевой узел для OPEN/CLOSE/PICK зависит от текущей фазы — дублируем с правильным `target`,
 * иначе `pureTransition` прыгнул бы в `initial` из любого состояния.
 */
export function createHomeSearchUiSchema(): StateMachineSchema<
  HomeSearchUiPhase,
  HomeSearchUiMachineEvent
> {
  return {
    id: 'homeSearchUi',
    initialState: 'initial',
    context: initialHomeSearchUiContext() as Record<string, unknown>,
    metadata: { draft: true, version: 1 },
    states: {
      initial: {
        meta: { listingPhase: 'initial' },
        on: {
          COMMIT_TEXT_SEARCH: {
            target: 'pending',
            assign: { hasSubmittedNonEmptyQuery: true } as Record<string, unknown>,
          },
          COMMIT_STRUCTURAL_ONLY: { target: 'pending' },
          RESET_SCREEN: {
            target: 'initial',
            assign: initialHomeSearchUiContext() as Record<string, unknown>,
          },
          OPEN_SORT_MODAL: { target: 'initial', assign: sortModalOpenAssign(true) as Record<string, unknown> },
          CLOSE_SORT_MODAL: { target: 'initial', assign: sortModalOpenAssign(false) as Record<string, unknown> },
          PICK_SORT_APPLIED: { target: 'initial', assign: sortModalOpenAssign(false) as Record<string, unknown> },
        },
      },
      pending: {
        meta: { listingPhase: 'pending' },
        on: {
          ADS_SESSION_READY: { target: 'ready' },
          COMMIT_TEXT_SEARCH: {
            target: 'pending',
            assign: { hasSubmittedNonEmptyQuery: true } as Record<string, unknown>,
          },
          COMMIT_STRUCTURAL_ONLY: { target: 'pending' },
          ADS_REFRESH_STARTED: { target: 'pending' },
          RESET_SCREEN: {
            target: 'initial',
            assign: initialHomeSearchUiContext() as Record<string, unknown>,
          },
          OPEN_SORT_MODAL: { target: 'pending', assign: sortModalOpenAssign(true) as Record<string, unknown> },
          CLOSE_SORT_MODAL: { target: 'pending', assign: sortModalOpenAssign(false) as Record<string, unknown> },
          PICK_SORT_APPLIED: { target: 'pending', assign: sortModalOpenAssign(false) as Record<string, unknown> },
        },
      },
      ready: {
        meta: { listingPhase: 'ready' },
        on: {
          ADS_REFRESH_STARTED: { target: 'pending' },
          COMMIT_TEXT_SEARCH: {
            target: 'pending',
            assign: { hasSubmittedNonEmptyQuery: true } as Record<string, unknown>,
          },
          COMMIT_STRUCTURAL_ONLY: { target: 'pending' },
          ADS_SESSION_READY: { target: 'ready' },
          RESET_SCREEN: {
            target: 'initial',
            assign: initialHomeSearchUiContext() as Record<string, unknown>,
          },
          OPEN_SORT_MODAL: { target: 'ready', assign: sortModalOpenAssign(true) as Record<string, unknown> },
          CLOSE_SORT_MODAL: { target: 'ready', assign: sortModalOpenAssign(false) as Record<string, unknown> },
          PICK_SORT_APPLIED: { target: 'ready', assign: sortModalOpenAssign(false) as Record<string, unknown> },
        },
      },
    },
  };
}

export function homeSearchUiSnapshot(
  phase: HomeSearchUiPhase,
  context?: Partial<HomeSearchUiMachineContext>,
): MachineSnapshot<HomeSearchUiPhase, HomeSearchUiMachineContext> {
  return {
    state: phase,
    context: { ...initialHomeSearchUiContext(), ...context },
  };
}
