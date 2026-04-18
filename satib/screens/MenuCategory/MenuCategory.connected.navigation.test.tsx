import { i18n } from '@lingui/core';
import { fireEvent, render } from '@testing-library/react-native';

import { APP_ROUTER } from '@/constants/ROUTER';

jest.mock('@tanstack/react-query', () => ({
  useQuery: jest.fn(() => ({
    data: {
      children: [{ id: 'child-1', title: 'Child 1', children: [] }],
    },
  })),
}));

jest.mock('@lingui/react', () => ({
  useLingui: () => ({
    i18n: {
      _: (value: unknown) => String(value ?? ''),
    },
  }),
}));

jest.mock('@shopify/restyle', () => ({
  useTheme: () => ({
    colors: {
      settingsScreenCanvas: '#000',
      settingsCardSurface: '#111',
      settingsRowSeparator: '#222',
      settingsCardBorder: '#333',
    },
  }),
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

jest.mock('@/hooks/useSatibRuntimeSettings', () => ({
  useSatibRuntimeSettings: () => ({
    market: 'uz',
    locale: 'ru',
    versionTree: 'v1',
    versionById: 'v1',
  }),
}));

jest.mock('./MenuCategory.screen', () => ({
  MenuCategoryView: ({ rows }: { rows: Array<{ id: string; label: string; onPress: () => void }> }) => {
    const React = require('react');
    const { Pressable, Text } = require('react-native');
    return React.createElement(
      React.Fragment,
      null,
      ...rows.map((row) =>
        React.createElement(
          Pressable,
          { key: row.id, testID: `row-${row.id}`, onPress: row.onPress },
          React.createElement(Text, null, row.label),
        ),
      ),
    );
  },
}));

jest.mock('../MenuSubcategory/menuSubcategoryPressResolver', () => ({
  resolveMenuSubcategoryPress: jest.fn(),
}));

jest.mock('@/navigation/navigateToHomeSubcategoriesFromMenu', () => ({
  navigateToHomeSubcategoriesFromMenu: jest.fn(),
}));

describe('MenuCategoryScreen leaf navigation', () => {
  const { MenuCategoryScreen } = require('./MenuCategory.connected') as typeof import('./MenuCategory.connected');
  const { resolveMenuSubcategoryPress } =
    require('../MenuSubcategory/menuSubcategoryPressResolver') as typeof import('../MenuSubcategory/menuSubcategoryPressResolver');
  const { navigateToHomeSubcategoriesFromMenu } =
    require('@/navigation/navigateToHomeSubcategoriesFromMenu') as typeof import('@/navigation/navigate/navigateToHomeSubcategoriesFromMenu');

  const mockNavigate = jest.fn();

  const baseProps = {
    navigation: {
      navigate: (...args: unknown[]) => mockNavigate(...args),
      canGoBack: () => true,
      goBack: jest.fn(),
      dispatch: jest.fn(),
    },
    route: {
      key: 'menu-category',
      name: APP_ROUTER.MenuCategory,
      params: {
        categoryId: 'parent-1',
        title: 'Parent',
      },
    },
  } as const;

  beforeAll(() => {
    i18n.activate('ru');
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('routes directly to HomeSubcategories for leaf nodes', () => {
    (resolveMenuSubcategoryPress as jest.Mock).mockReturnValue({
      type: 'direct-home',
      categoryId: 'child-1',
      title: 'Child 1',
    });

    const { getByTestId } = render(<MenuCategoryScreen {...(baseProps as any)} />);
    fireEvent.press(getByTestId('row-category-child-1'));

    expect(resolveMenuSubcategoryPress).toHaveBeenCalledWith({
      id: 'child-1',
      title: 'Child 1',
      children: [],
    });
    expect(navigateToHomeSubcategoriesFromMenu).toHaveBeenCalledWith({
      categoryId: 'child-1',
      title: 'Child 1',
    });
    expect(mockNavigate).not.toHaveBeenCalledWith(APP_ROUTER.MenuSubcategory, expect.anything());
  });

  it('keeps drill-down for non-leaf nodes', () => {
    (resolveMenuSubcategoryPress as jest.Mock).mockReturnValue({
      type: 'drill-down',
    });

    const { getByTestId } = render(<MenuCategoryScreen {...(baseProps as any)} />);
    fireEvent.press(getByTestId('row-category-child-1'));

    expect(navigateToHomeSubcategoriesFromMenu).not.toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.MenuSubcategory, {
      categoryId: 'parent-1',
      categoryTitle: 'Parent',
      subcategoryId: 'child-1',
      subcategoryTitle: 'Child 1',
    });
  });
});
