/**
 * Правила локального избранного перед dispatch в Famous.
 */

/**
 * Нужно ли вызвать `mergePaymos` перед `togglePinnedPaymosId`, чтобы карточка появилась
 * во вкладке «Избранное» (пересечение pinned ∩ paymos).
 *
 * @param isCurrentlyPinned — состояние **до** тапа (уже в `pinnedPaymosIds`).
 */
export function shouldMergePaymoBeforePinToggle(isCurrentlyPinned: boolean): boolean {
  return !isCurrentlyPinned;
}
