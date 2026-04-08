/// <reference types="jest" />

import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { HomeSubcategoriesScreen } from './HomeSubcategories.connected';
import { MarketProvider } from '@/core/react/contexts/MarketContext';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => React.createElement(View) };
});

jest.mock('@/api/categories', () => ({
  categoriesApi: {
    getCategoryById: jest.fn(async () => ({
      id: 'cat-root',
      slug: '',
      title: 'Root',
      path: '',
      children: [
        { id: 'sub-1', slug: 's1', title: 'Подкатегория 1' },
        { id: 'sub-2', slug: 's2', title: 'Подкатегория 2' },
      ],
      breadcrumbs: [],
    })),
  },
}));

jest.mock('@/api/ads', () => ({
  adsApi: {
    getAds: jest.fn(async ({ categoryId }: { categoryId?: string }) => ({
      data: categoryId === 'sub-2' ? [] : [{ id: 'ad-1' }],
      nextCursor: null,
      hasMore: false,
    })),
  },
}));

describe('HomeSubcategoriesScreen', () => {
  it('navigates to CategoryFilters with initialCategoryLabel and initialCategoryId when user taps a subcategory', async () => {
    const navigate = jest.fn();
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    });

    const { findByTestId, queryByTestId } = render(
      <QueryClientProvider client={queryClient}>
        <MarketProvider>
          <LinguiProvider>
            <HomeSubcategoriesScreen
              navigation={{ navigate, goBack: jest.fn() } as any}
              route={{ params: { categoryId: 'cat-any', title: 'Категория' } } as any}
            />
          </LinguiProvider>
        </MarketProvider>
      </QueryClientProvider>
    );

    await findByTestId('home-subcategories-item-sub-1');
    expect(queryByTestId('home-subcategories-item-sub-2')).toBeNull();

    fireEvent.press(await findByTestId('home-subcategories-item-sub-1'));

    expect(navigate).toHaveBeenCalledWith('CategoryFilters', {
      initialCategoryLabel: 'Подкатегория 1',
      initialCategoryId: 'sub-1',
    });
  });
});

