import {
  clearSortSurfaceRegistry,
  createSortSurfaceIntegration,
  getRegisteredSortSurface,
  isSortSurfaceKind,
  registerSortSurface,
} from './sortSurface.factories';

describe('sortSurface.factories', () => {
  afterEach(() => {
    clearSortSurfaceRegistry();
  });

  it('isSortSurfaceKind narrows known kinds', () => {
    expect(isSortSurfaceKind('home-subcategories-feed')).toBe(true);
    expect(isSortSurfaceKind('payments-ledger')).toBe(true);
    expect(isSortSurfaceKind('unknown')).toBe(false);
  });

  it('createSortSurfaceIntegration returns stable shape', () => {
    expect(createSortSurfaceIntegration('advertisement-catalog')).toEqual({ kind: 'advertisement-catalog' });
  });

  it('registerSortSurface / getRegisteredSortSurface round-trip', () => {
    const i = createSortSurfaceIntegration('payments-ledger');
    registerSortSurface(i);
    expect(getRegisteredSortSurface('payments-ledger')).toBe(i);
    expect(getRegisteredSortSurface('home-subcategories-feed')).toBeUndefined();
  });
});
