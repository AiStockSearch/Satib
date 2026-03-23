export type SearchModalCloseReason = 'backdrop' | 'close_button' | 'submit' | 'single_select';
export type SearchModalSource = 'local' | 'remote';

export function trackSearchModalOpen(_params: { modalId: string; mode: 'single' | 'multi'; source: SearchModalSource }): void {
  // intentionally no-op
}

export function trackSearchModalQueryChange(_params: { modalId: string; queryLength: number; source: SearchModalSource }): void {
  // intentionally no-op
}

export function trackSearchModalSelect(_params: { modalId: string; itemId: string; mode: 'single' | 'multi'; selectedCount: number }): void {
  // intentionally no-op
}

export function trackSearchModalSubmit(_params: { modalId: string; selectedCount: number }): void {
  // intentionally no-op
}

export function trackSearchModalLoadMore(_params: { modalId: string; source: SearchModalSource; hasMoreBefore: boolean }): void {
  // intentionally no-op
}

export function trackSearchModalClose(_params: { modalId: string; reason: SearchModalCloseReason }): void {
  // intentionally no-op
}
