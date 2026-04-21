import { uiEventBus } from '@/core/events';

/**
 * Счётчик «кто просит скрыть табы». Нужен, чтобы ModalWrapper при закрытии не вызывал
 * `show`, пока экран вроде CreateListing всё ещё удерживает hide через useFocusEffect.
 */
let hideRequestDepth = 0;

export function bottomTabsAcquireHidden(): void {
  hideRequestDepth += 1;
  if (hideRequestDepth === 1) {
    uiEventBus.emit('ui:bottom-tabs:hide', undefined);
  }
}

export function bottomTabsReleaseHidden(): void {
  hideRequestDepth = Math.max(0, hideRequestDepth - 1);
  if (hideRequestDepth === 0) {
    uiEventBus.emit('ui:bottom-tabs:show', undefined);
  }
}

/**
 * После `CommonActions.reset` корня пары hide/release с размонтированных экранов могут
 * потеряться — счётчик не обнуляется и табы не показываются. Сбрасываем глубину и
 * эмитим show (например после входа/выхода на главную).
 */
export function ensureBottomTabsVisible(): void {
  hideRequestDepth = 0;
  uiEventBus.emit('ui:bottom-tabs:show', undefined);
}

/** Только для Jest — сброс между тестами. */
export function __resetBottomTabsVisibilityLockForTests(): void {
  hideRequestDepth = 0;
}
