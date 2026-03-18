import type { AppTabKey } from '@/components/AppBottomTabs';

/**
 * Минимальный адаптер аналитики для bottom tabs.
 * Сейчас — no-op, но интерфейс подготовлен под реальный SDK в будущем.
 */
export function trackTabPress(_tabId: AppTabKey): void {
  // intentionally no-op
}

export function trackCtaPress(): void {
  // intentionally no-op
}

export function trackTabLongPress(_tabId: AppTabKey): void {
  // intentionally no-op
}

