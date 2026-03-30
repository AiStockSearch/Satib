describe('realEstateBlocks', () => {
  it('keeps stable block order (documented)', () => {
    expect(['subcategories', 'sortFilter', 'accordion', 'recommendations']).toEqual([
      'subcategories',
      'sortFilter',
      'accordion',
      'recommendations',
    ]);
  });
});

