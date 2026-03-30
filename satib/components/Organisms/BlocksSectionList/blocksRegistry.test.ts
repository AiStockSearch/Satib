import { createBlocksRegistry } from './blocksRegistry';

describe('createBlocksRegistry', () => {
  it('preserves kinds order and generates ids', () => {
    const registry = createBlocksRegistry(['a', 'b', 'c'] as const);

    expect(registry.kinds).toEqual(['a', 'b', 'c']);
    expect(registry.createBlocks()).toEqual([
      { kind: 'a', id: 'a' },
      { kind: 'b', id: 'b' },
      { kind: 'c', id: 'c' },
    ]);
  });

  it('supports custom ids by kind', () => {
    const registry = createBlocksRegistry(['x', 'y'] as const);

    expect(registry.createBlocks({ idByKind: { x: 'id-x' } })).toEqual([
      { kind: 'x', id: 'id-x' },
      { kind: 'y', id: 'y' },
    ]);
  });
});

