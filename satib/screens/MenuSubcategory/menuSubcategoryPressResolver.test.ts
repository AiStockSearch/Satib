import { resolveMenuSubcategoryPress } from './menuSubcategoryPressResolver';

describe('resolveMenuSubcategoryPress', () => {
  it('returns direct-home for leaf with valid id', () => {
    expect(
      resolveMenuSubcategoryPress({
        id: '  cat-1  ',
        title: '  Electronics  ',
        children: [],
      }),
    ).toEqual({
      type: 'direct-home',
      categoryId: 'cat-1',
      title: 'Electronics',
    });
  });

  it('returns drill-down when children exist', () => {
    expect(
      resolveMenuSubcategoryPress({
        id: 'cat-1',
        title: 'Electronics',
        children: [{ id: 'child-1' }],
      }),
    ).toEqual({ type: 'drill-down' });
  });

  it('returns direct-home when children are undefined and id is valid', () => {
    expect(
      resolveMenuSubcategoryPress({
        id: 'cat-2',
        title: 'Phones',
      }),
    ).toEqual({
      type: 'direct-home',
      categoryId: 'cat-2',
      title: 'Phones',
    });
  });

  it('returns drill-down when leaf id is empty', () => {
    expect(
      resolveMenuSubcategoryPress({
        id: '   ',
        title: 'No Id',
        children: [],
      }),
    ).toEqual({ type: 'drill-down' });
  });
});
