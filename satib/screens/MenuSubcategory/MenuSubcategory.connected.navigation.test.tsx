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
    versionById: 'v1',
  }),
}));

jest.mock('./MenuSubcategory.screen', () => ({
  MenuSubcategoryView: ({ rows }: { rows: Array<{ id: string; label: string; onPress: () => void }> }) => {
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

jest.mock('./menuSubcategoryPressResolver', () => ({
  resolveMenuSubcategoryPress: jest.fn(),
}));

jest.mock('@/navigation/navigateToHomeSubcategoriesFromMenu', () => ({
  navigateToHomeSubcategoriesFromMenu: jest.fn(),
}));

describe('MenuSubcategoryScreen child navigation', () => {
  const { MenuSubcategoryScreen } = require('./MenuSubcategory.connected') as typeof import('./MenuSubcategory.connected');
  const { resolveMenuSubcategoryPress } =
    require('./menuSubcategoryPressResolver') as typeof import('./menuSubcategoryPressResolver');
  const { navigateToHomeSubcategoriesFromMenu } =
    require('@/navigation/navigateToHomeSubcategoriesFromMenu') as typeof import('@/navigation/navigate/navigateToHomeSubcategoriesFromMenu');

  const mockNavigate = jest.fn();
  const mockCanGoBack = jest.fn(() => false);
  const mockGoBack = jest.fn();

  const baseProps = {
    navigation: {
      navigate: (...args: unknown[]) => mockNavigate(...args),
      canGoBack: () => mockCanGoBack(),
      goBack: () => mockGoBack(),
    },
    route: {
      key: 'menu-subcategory',
      name: APP_ROUTER.MenuSubcategory,
      params: {
        categoryId: 'cat-1',
        categoryTitle: 'Category',
        subcategoryId: 'sub-1',
        subcategoryTitle: 'Subcategory',
      },
    },
  } as const;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  beforeAll(() => {
    i18n.activate('ru');
  });

  it('routes direct-home via navigateToHomeSubcategoriesFromMenu and does not call navigation.navigate', () => {
    (resolveMenuSubcategoryPress as jest.Mock).mockReturnValue({
      type: 'direct-home',
      categoryId: 'child-1',
      title: 'Child 1',
    });

    const { getByTestId } = render(<MenuSubcategoryScreen {...(baseProps as any)} />);
    fireEvent.press(getByTestId('row-subcategory-child-1'));

    expect(resolveMenuSubcategoryPress).toHaveBeenCalledTimes(1);
    expect(resolveMenuSubcategoryPress).toHaveBeenCalledWith({ id: 'child-1', title: 'Child 1', children: [] });
    expect(navigateToHomeSubcategoriesFromMenu).toHaveBeenCalledTimes(1);
    expect(navigateToHomeSubcategoriesFromMenu).toHaveBeenCalledWith({
      categoryId: 'child-1',
      title: 'Child 1',
    });
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('routes drill-down via navigation.navigate with existing params shape', () => {
    (resolveMenuSubcategoryPress as jest.Mock).mockReturnValue({ type: 'drill-down' });

    const { getByTestId } = render(<MenuSubcategoryScreen {...(baseProps as any)} />);
    fireEvent.press(getByTestId('row-subcategory-child-1'));

    expect(resolveMenuSubcategoryPress).toHaveBeenCalledTimes(1);
    expect(resolveMenuSubcategoryPress).toHaveBeenCalledWith({ id: 'child-1', title: 'Child 1', children: [] });
    expect(navigateToHomeSubcategoriesFromMenu).not.toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.MenuSubcategory, {
      categoryId: 'cat-1',
      categoryTitle: 'Category',
      subcategoryId: 'child-1',
      subcategoryTitle: 'Child 1',
    });
  });
});
