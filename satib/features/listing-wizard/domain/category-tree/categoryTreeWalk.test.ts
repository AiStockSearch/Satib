import type { ListingWizardCategorySegment } from '../../model/listingWizardState';
import {
  categoryPathEndsAtLeaf,
  collectNodesInSubtree,
  findPathByTitleTrail,
  findPathToCategoryId,
  getCategoryOptionsForPrefix,
  mapCategoryTreeDtoToWizardNode,
  nodeIsLeaf,
  pathSegmentsFromCategoryIds,
  splitCategoryBreadcrumbLabel,
  walkToNodeByPrefix,
} from './categoryTreeWalk';

describe('categoryTreeWalk', () => {
  const tree = mapCategoryTreeDtoToWizardNode({
    id: 'root',
    title: 'Root',
    children: [
      {
        id: 'a',
        title: 'A',
        children: [
          { id: 'a1', title: 'A1', children: [] },
          { id: 'a2', title: 'A2', children: [{ id: 'a2x', title: 'A2X', children: [] }] },
        ],
      },
      { id: 'b', title: 'B', children: [] },
    ],
  });

  it('mapCategoryTreeDtoToWizardNode normalizes titles and children', () => {
    expect(tree.id).toBe('root');
    expect(tree.children).toHaveLength(2);
    expect(nodeIsLeaf(tree.children[1]!)).toBe(true);
  });

  it('getCategoryOptionsForPrefix returns root children for empty prefix', () => {
    const opts = getCategoryOptionsForPrefix(tree, []);
    expect(opts.map((x) => x.id)).toEqual(['a', 'b']);
  });

  it('getCategoryOptionsForPrefix descends prefix', () => {
    const prefix: ListingWizardCategorySegment[] = [{ id: 'a', title: 'A' }];
    const opts = getCategoryOptionsForPrefix(tree, prefix);
    expect(opts.map((x) => x.id)).toEqual(['a1', 'a2']);
  });

  it('categoryPathEndsAtLeaf is true only when last node is leaf', () => {
    expect(categoryPathEndsAtLeaf(tree, [{ id: 'b', title: 'B' }])).toBe(true);
    expect(categoryPathEndsAtLeaf(tree, [{ id: 'a', title: 'A' }])).toBe(false);
    expect(categoryPathEndsAtLeaf(tree, [{ id: 'a', title: 'A' }, { id: 'a1', title: 'A1' }])).toBe(true);
    expect(
      categoryPathEndsAtLeaf(tree, [
        { id: 'a', title: 'A' },
        { id: 'a2', title: 'A2' },
        { id: 'a2x', title: 'A2X' },
      ]),
    ).toBe(true);
  });

  it('walkToNodeByPrefix returns root or null on bad path', () => {
    expect(walkToNodeByPrefix(tree, [])?.id).toBe('root');
    expect(walkToNodeByPrefix(tree, [{ id: 'a', title: 'A' }])?.id).toBe('a');
    expect(walkToNodeByPrefix(tree, [{ id: 'no', title: 'No' }])).toBe(null);
  });

  it('collectNodesInSubtree collects from root children or from anchor', () => {
    const all = collectNodesInSubtree(tree, []);
    expect(all.length).toBeGreaterThan(1);

    const anchored = collectNodesInSubtree(tree, [{ id: 'a', title: 'A' }]);
    expect(anchored.some((x) => x.node.id === 'a')).toBe(true);
    expect(anchored.some((x) => x.node.id === 'b')).toBe(false);
  });

  it('findPathToCategoryId returns full path to a node id', () => {
    const p = findPathToCategoryId(tree, 'a2x');
    expect(p?.map((s) => s.id)).toEqual(['a', 'a2', 'a2x']);
  });

  it('pathSegmentsFromCategoryIds walks by id chain', () => {
    const p = pathSegmentsFromCategoryIds(tree, ['a', 'a2', 'a2x']);
    expect(p?.map((s) => s.id)).toEqual(['a', 'a2', 'a2x']);
  });

  it('findPathByTitleTrail matches segment titles', () => {
    const p = findPathByTitleTrail(tree, ['A', 'A2', 'A2X']);
    expect(p?.map((s) => s.id)).toEqual(['a', 'a2', 'a2x']);
  });

  it('splitCategoryBreadcrumbLabel splits common separators', () => {
    expect(splitCategoryBreadcrumbLabel('Работа / Вакансии / Удалённая')).toEqual([
      'Работа',
      'Вакансии',
      'Удалённая',
    ]);
  });
});

