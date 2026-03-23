import { CATEGORY_FILTERS_SECTIONS } from '@/screens/CategoryFilters/CategoryFilters.sections';

describe('CATEGORY_FILTERS_SECTIONS', () => {
  it('keeps stable section order and item ids', () => {
    expect(CATEGORY_FILTERS_SECTIONS.map((section) => section.data.map((item) => item.id))).toEqual([
      ['category', 'location', 'price'],
      ['condition', 'diagonal'],
      ['manufacturer', 'model'],
      ['rating', 'exchange'],
    ]);
  });
});

