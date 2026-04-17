/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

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
      subcategoriesSectionTitle: 'Услуги',
      subcategoriesToolbarCopy: { sort: 'Сортировать', filters: 'Фильтры' },
      recommendationsEmptyCopy: { text: 'empty', description: 'empty' },
      onPressCategory: () => undefined,
      onPressItem: () => undefined,
      onPressShowOnMap: () => undefined,
      onPressSortToolbar: () => undefined,
      onPressFiltersToolbar: () => undefined,
      sortToolbarActive: false,
    });

    expect(Object.keys(renderers).sort()).toEqual(
      ['accordion', 'featured', 'recommendations', 'subcategories', 'reels', 'promoSlot'].sort()
    );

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
      subcategoriesSectionTitle: 'Услуги',
      subcategoriesToolbarCopy: { sort: 'Сортировать', filters: 'Фильтры' },
      recommendationsEmptyCopy: { text: 'empty', description: 'empty' },
      onPressCategory: () => undefined,
      onPressItem: () => undefined,
      onPressShowOnMap: () => undefined,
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
      subcategoriesSectionTitle: 'Услуги',
      subcategoriesToolbarCopy: { sort: 'Сортировать', filters: 'Фильтры' },
      recommendationsEmptyCopy: { text: 'empty', description: 'empty' },
      onPressCategory: () => undefined,
      onPressItem: () => undefined,
      onPressShowOnMap: () => undefined,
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

  it('pressing empty-state show-on-map button calls handler', () => {
    const onPressShowOnMap = jest.fn();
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
      subcategoriesSectionTitle: 'Услуги',
      subcategoriesToolbarCopy: { sort: 'Сортировать', filters: 'Фильтры' },
      recommendationsEmptyCopy: { text: 'empty', description: 'empty' },
      onPressCategory: () => undefined,
      onPressItem: () => undefined,
      onPressShowOnMap,
      onPressSortToolbar: () => undefined,
      onPressFiltersToolbar: () => undefined,
      sortToolbarActive: false,
    });

    const { getByTestId } = render(
      <AppRestyleProvider forcedScheme='light'>
        <LinguiProvider>{renderers.subcategories()}</LinguiProvider>
      </AppRestyleProvider>
    );

    fireEvent.press(getByTestId('home-subcategories-show-on-map-button'));
    expect(onPressShowOnMap).toHaveBeenCalledTimes(1);
  });
});

