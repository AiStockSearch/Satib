import type React from 'react';

import type { BlockModel, BlocksSectionListRenderers } from './BlocksSectionList.types';

type AnyRenderer = () => React.ReactElement | null;

export type BlocksRegistry<K extends string> = {
  kinds: readonly K[];
  /**
   * Create blocks in a stable order based on `kinds`.
   * `idByKind` lets callers keep predictable ids for analytics/testIDs.
   */
  createBlocks: (params?: { idByKind?: Partial<Record<K, string>> }) => Array<BlockModel<K>>;
  /**
   * Type-safe renderer map creator:
   * forces complete coverage for all `kinds` and forbids extra keys.
   */
  createRenderers: (renderers: BlocksSectionListRenderers<K>) => BlocksSectionListRenderers<K>;
};

export function createBlocksRegistry<const Kinds extends readonly string[]>(
  kinds: Kinds
): BlocksRegistry<Kinds[number]> {
  type K = Kinds[number];

  const typedKinds = kinds as unknown as readonly K[];

  return {
    kinds: typedKinds,
    createBlocks: (params) =>
      typedKinds.map((kind) => ({
        kind,
        id: params?.idByKind?.[kind] ?? String(kind),
      })),
    createRenderers: (renderers) => renderers,
  };
}

