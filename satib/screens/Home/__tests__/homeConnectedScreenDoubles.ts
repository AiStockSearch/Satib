/** Общие spy для моков Famous / favorite sync в `Home.connected.test.tsx`. */
export const famousDoubles = {
  mergePaymos: jest.fn(),
  togglePinnedPaymosId: jest.fn(),
};

export const favoriteSyncDoubles = {
  enqueue: jest.fn(),
};

/** Снимок `pinnedPaymosIds` для `useFamous` (меняется из теста до `render`). */
export let pinnedPaymosIdsForTest: string[] = [];

/** Пустой блок «Для вас» / featured + `isEmpty` для проверки промо-заглушки. */
let featuredBlockEmptyForTest = false;

export function getFeaturedBlockEmptyForTest(): boolean {
  return featuredBlockEmptyForTest;
}

export function setFeaturedBlockEmptyForTest(value: boolean): void {
  featuredBlockEmptyForTest = value;
}

export function resetHomeConnectedScreenDoubles() {
  pinnedPaymosIdsForTest = [];
  featuredBlockEmptyForTest = false;
  famousDoubles.mergePaymos.mockClear();
  famousDoubles.togglePinnedPaymosId.mockClear();
  favoriteSyncDoubles.enqueue.mockClear();
}
