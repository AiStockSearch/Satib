/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { createHomeBlocksRenderers } from '../HomeBlocksRenderers';

describe('createHomeBlocksRenderers', () => {
  it('returns all expected kinds', () => {
    const vm: any = {
      categories: [],
      accordionTitle: 'A',
      accordionItems: [],
      featuredItems: [],
      recommendationsTitle: 'R',
      recommendationsItems: [],
    };
    const status: any = {
      subcategories: { isLoading: false, isError: false, isEmpty: true },
      accordion: { isLoading: false, isError: false, isEmpty: true },
      featured: { isLoading: false, isError: false, isEmpty: true },
      recommendations: { isLoading: false, isError: false, isEmpty: true },
    };

    const renderers = createHomeBlocksRenderers({
      vm,
      status,
      navigation: { goBack: () => undefined },
      subcategoriesSectionTitle: 'Услуги',
      subcategoriesToolbarCopy: { sort: 'Сортировать', filters: 'Фильтры' },
      recommendationsEmptyCopy: { text: 'empty', description: 'empty' },
      onPressCategory: () => undefined,
      onPressItem: () => undefined,
      onPressSortToolbar: () => undefined,
      onPressFiltersToolbar: () => undefined,
    });

    expect(Object.keys(renderers).sort()).toEqual(['accordion', 'featured', 'recommendations', 'subcategories'].sort());

    // Smoke render a couple blocks to ensure no crash.
    render(
      <LinguiProvider>
        <>
          {renderers.subcategories()}
          {renderers.recommendations()}
        </>
      </LinguiProvider>
    );
  });
});

