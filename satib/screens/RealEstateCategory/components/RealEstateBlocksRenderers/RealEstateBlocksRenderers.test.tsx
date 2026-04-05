/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { createRealEstateBlocksRenderers } from './RealEstateBlocksRenderers';

function StubToolbar() {
  return null;
}

describe('createRealEstateBlocksRenderers', () => {
  it('returns all expected kinds', () => {
    const vm: any = {
      categoryHeading: 'Недвижимость',
      subcategories: [],
      accordionTitle: 'A',
      accordionItems: [],
      recommendationsTitle: 'R',
      recommendationsItems: [],
      sortLabel: 'Sort',
      filtersLabel: 'Filters',
      activeFiltersCount: 0,
    };

    const renderers = createRealEstateBlocksRenderers({
      vm,
      sort: {
        sortDescription: 'Новые',
        sortOptions: [],
        selectedSortId: 'new',
        onSelectSort: () => undefined,
        onPressFilters: () => undefined,
      },
      status: {
        subcategories: { isLoading: false, isError: false, isEmpty: false },
        accordion: { isLoading: false, isError: false, isEmpty: false },
        recommendations: { isLoading: false, isError: false, isEmpty: false },
        sortFilter: { isLoading: false, isError: false, isEmpty: false },
      },
      onPressSubcategory: () => undefined,
      onPressItem: () => undefined,
      RealEstateSortFilterToolbar: StubToolbar as any,
    });

    expect(Object.keys(renderers).sort()).toEqual(['accordion', 'recommendations', 'sortFilter', 'subcategories'].sort());

    render(
      <LinguiProvider>
        <>
          {renderers.subcategories()}
          {renderers.sortFilter()}
          {renderers.recommendations()}
        </>
      </LinguiProvider>
    );
  });
});

