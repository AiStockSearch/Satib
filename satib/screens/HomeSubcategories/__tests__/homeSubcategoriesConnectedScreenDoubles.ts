export const famousDoubles = {
  mergePaymos: jest.fn(),
  togglePinnedPaymosId: jest.fn(),
};

export const favoriteSyncDoubles = {
  enqueue: jest.fn(),
};

export let pinnedPaymosIdsForTest: string[] = [];

export function resetHomeSubcategoriesConnectedScreenDoubles() {
  pinnedPaymosIdsForTest = [];
  famousDoubles.mergePaymos.mockClear();
  famousDoubles.togglePinnedPaymosId.mockClear();
  favoriteSyncDoubles.enqueue.mockClear();
}
