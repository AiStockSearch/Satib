import {
  buildCategoryFilterSections,
  CATEGORY_FILTERS_SECTIONS,
} from '@/screens/CategoryFilters/CategoryFilters.sections';

describe('CATEGORY_FILTERS_SECTIONS', () => {
  it('keeps stable section order and item ids', () => {
    expect(CATEGORY_FILTERS_SECTIONS.map((section) => section.data.map((item) => item.id))).toEqual([
      ['category', 'location', 'price'],
    ]);
  });

  it('renders dynamic section rows when effective schema has fields', () => {
    const sections = buildCategoryFilterSections({
      dynamicSchema: [
        {
          key: 'rooms',
          type: 'select',
          label: 'Комнат',
          options: [{ id: '2', label: '2' }],
        },
      ],
    });

    expect(sections[0]?.data.some((item) => item.id === 'dynamic:rooms')).toBe(true);
  });
});

