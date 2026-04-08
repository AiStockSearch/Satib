import React from 'react';
import { act, fireEvent } from '@testing-library/react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { AppStackParamList } from '@/navigation/types';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { CreateListingFlowStack } from '../flow/CreateListingFlowStack';

const TestStack = createNativeStackNavigator<AppStackParamList>();

function CreateListingTestHost() {
  return (
    <TestStack.Navigator>
      <TestStack.Screen name="CreateListing" component={CreateListingFlowStack} options={{ headerShown: false }} />
    </TestStack.Navigator>
  );
}

const LEAF_CATEGORY_ID = 'leaf-cat';

const MOCK_CATEGORIES_TREE = {
  market: 'UZ',
  version: 1,
  locale: 'ru',
  root: {
    id: 'api-root',
    title: 'Root',
    children: [{ id: LEAF_CATEGORY_ID, title: 'Leaf Cat', children: [] }],
  },
};

const mockUseQuery = jest.fn();

jest.mock('@tanstack/react-query', () => ({
  ...jest.requireActual('@tanstack/react-query'),
  useQuery: (opts: unknown) => mockUseQuery(opts),
}));

jest.mock('@/hooks/useSatibRuntimeSettings', () => ({
  useSatibRuntimeSettings: () => ({
    market: 'UZ',
    locale: 'ru',
    versionTree: '1',
    versionById: 1,
  }),
}));

jest.mock('@react-navigation/native', () => {
  const ReactNav = jest.requireActual('@react-navigation/native');
  const React = require('react');
  return {
    ...ReactNav,
    useFocusEffect: (cb: () => void | (() => void)) => {
      React.useEffect(() => {
        const cleanup = cb();
        return typeof cleanup === 'function' ? cleanup : undefined;
      }, []);
    },
  };
});

// NavigationContainer внутри @react-navigation/elements ожидает контексты safe-area.
// В jest.setup у нас очень “тонкий” мок safe-area, поэтому усиливаем локально для этого теста.
jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  const insets = { top: 0, right: 0, bottom: 0, left: 0 };
  const frame = { x: 0, y: 0, width: 390, height: 844 };

  const SafeAreaInsetsContext = React.createContext(insets);
  const SafeAreaFrameContext = React.createContext(frame);

  return {
    SafeAreaProvider: ({ children }: { children: import('react').ReactNode }) =>
      React.createElement(
        SafeAreaFrameContext.Provider,
        { value: frame },
        React.createElement(SafeAreaInsetsContext.Provider, { value: insets }, children),
      ),
    SafeAreaView: ({ children }: { children: import('react').ReactNode }) => children,
    SafeAreaInsetsContext,
    SafeAreaFrameContext,
    useSafeAreaInsets: () => insets,
  };
});

describe('CreateListingFlowStack smoke', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseQuery.mockImplementation((opts: { queryKey?: unknown[]; enabled?: boolean }) => {
      const key = opts?.queryKey ?? [];
      const kind = String(key[1] ?? '');

      if (kind === 'categories-tree') {
        return { data: MOCK_CATEGORIES_TREE, isLoading: false, isError: false, refetch: jest.fn() };
      }

      if (kind === 'category-attributes-schema') {
        // По умолчанию категория не выбрана, запрос disabled — но пусть будет стабильный shape.
        if (opts.enabled === false) {
          return { data: undefined, isLoading: false, isError: false, refetch: jest.fn() };
        }
        return { data: { schema: { properties: [] } }, isLoading: false, isError: false, refetch: jest.fn() };
      }

      return { data: undefined, isLoading: false, isError: false, refetch: jest.fn() };
    });
  });

  it('does not advance to step 1 when step 0 invalid (guards)', async () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { NavigationContainer } = require('@react-navigation/native');

    const { getByTestId, queryByTestId } = renderWithRestyle(
      <LinguiProvider>
        <NavigationContainer>
          <CreateListingTestHost />
        </NavigationContainer>
      </LinguiProvider>,
    );

    // Stack/VirtualizedList могут триггерить async updates — даём один tick.
    await act(async () => {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 0);
      });
    });

    expect(getByTestId('listing-wizard-step-0-root')).toBeTruthy();
    expect(queryByTestId('listing-wizard-step-1-root')).toBeNull();
    expect(getByTestId('listing-wizard-cta-next').props.accessibilityState?.disabled).toBe(true);

    act(() => {
      fireEvent.press(getByTestId('listing-wizard-cta-next'));
    });

    // Всё ещё на шаге 0.
    expect(getByTestId('listing-wizard-step-0-root')).toBeTruthy();
    expect(queryByTestId('listing-wizard-step-1-root')).toBeNull();
  });
});

