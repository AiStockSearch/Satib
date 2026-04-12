import type { SortSurfaceIntegration, SortSurfaceKind } from './sortChoice.types';

const SORT_SURFACE_KINDS: readonly SortSurfaceKind[] = [
  'home-subcategories-feed',
  'advertisement-catalog',
  'payments-ledger',
] as const;

export function isSortSurfaceKind(value: string): value is SortSurfaceKind {
  return (SORT_SURFACE_KINDS as readonly string[]).includes(value);
}

/**
 * Stub factory — screens keep mappers in Connected until FS-4 option builders land.
 * Returns a stable integration object for the given surface kind.
 */
export function createSortSurfaceIntegration(kind: SortSurfaceKind): SortSurfaceIntegration {
  return { kind };
}

const registry = new Map<SortSurfaceKind, SortSurfaceIntegration>();

/** Optional registry for future plugin-style surfaces without editing core (FS-4+). */
export function registerSortSurface(integration: SortSurfaceIntegration): void {
  registry.set(integration.kind, integration);
}

export function getRegisteredSortSurface(kind: SortSurfaceKind): SortSurfaceIntegration | undefined {
  return registry.get(kind);
}

/** Test helper — clears module registry between cases. */
export function clearSortSurfaceRegistry(): void {
  registry.clear();
}
