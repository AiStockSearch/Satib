/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';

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
      sortToolbarActive: false,
    });

    expect(Object.keys(renderers).sort()).toEqual(
      ['accordion', 'featured', 'recommendations', 'subcategories', 'reels', 'promoSlot'].sort()
    );

    // Smoke render a couple blocks to ensure no crash.
    render(
      <AppRestyleProvider forcedScheme='light'>
        <LinguiProvider>
          <>
            {renderers.subcategories()}
            {renderers.recommendations()}
          </>
        </LinguiProvider>
      </AppRestyleProvider>
    );
  });

  it('featured toolbar shows sort active indicator when sortToolbarActive', () => {
    const vm: any = {
      categories: [],
      accordionTitle: 'A',
      accordionItems: [],
      featuredTitle: 'F',
      featuredItems: [{ id: 'f1', title: 'F1', subtitle: 's', priceText: '' }],
      recommendationsTitle: 'R',
      recommendationsItems: [],
    };
    const status: any = {
      subcategories: { isLoading: false, isError: false, isEmpty: true },
      accordion: { isLoading: false, isError: false, isEmpty: true },
      featured: { isLoading: false, isError: false, isEmpty: false },
      recommendations: { isLoading: false, isError: false, isEmpty: true },
    };

    const renderersOn = createHomeBlocksRenderers({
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
      sortToolbarActive: true,
    });

    const { getByTestId } = render(
      <AppRestyleProvider forcedScheme='light'>
        <LinguiProvider>{renderersOn.featured()}</LinguiProvider>
      </AppRestyleProvider>
    );
    expect(getByTestId('home-subcategories-sort-active-indicator')).toBeTruthy();

    const renderersOff = createHomeBlocksRenderers({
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
      sortToolbarActive: false,
    });

    const { queryByTestId } = render(
      <AppRestyleProvider forcedScheme='light'>
        <LinguiProvider>{renderersOff.featured()}</LinguiProvider>
      </AppRestyleProvider>
    );
    expect(queryByTestId('home-subcategories-sort-active-indicator')).toBeNull();
  });
});

