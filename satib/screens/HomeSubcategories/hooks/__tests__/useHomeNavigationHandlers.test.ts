/// <reference types="jest" />

import { renderHook } from '@testing-library/react-native';

import { useHomeNavigationHandlers } from '../useHomeNavigationHandlers';

const mockNavigateToAppDetails = jest.fn();
jest.mock('@/navigation/navigateToAppDetails', () => ({
  navigateToAppDetails: (...args: unknown[]) => mockNavigateToAppDetails(...args),
}));

const mockNavigateToHomeSubcategories = jest.fn();
jest.mock('@/navigation/navigateToHomeSubcategories', () => ({
  navigateToHomeSubcategories: (...args: unknown[]) => mockNavigateToHomeSubcategories(...args),
}));

const mockNavigateToNotifications = jest.fn();
jest.mock('@/navigation/navigateToNotifications', () => ({
  navigateToNotifications: (...args: unknown[]) => mockNavigateToNotifications(...args),
}));

describe('useHomeNavigationHandlers', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('routes item press to Details via helper', () => {
    const homeNavigate = jest.fn() as any;
    const appNavigation = { navigate: jest.fn() } as any;

    const { result } = renderHook(() => useHomeNavigationHandlers(homeNavigate, appNavigation));

    result.current.onPressItem({
      id: 'ad-1',
      title: 'T',
      subtitle: 'S',
      priceKind: 'exchange',
      priceText: 'Обмен',
    } as any);

    expect(mockNavigateToAppDetails).toHaveBeenCalledWith(appNavigation, {
      itemId: 'ad-1',
      title: 'T',
      priceHint: { kind: 'exchange', text: 'Обмен' },
    });
  });

  it('routes category press to category hub (RealEstateCategory) via helper', () => {
    const homeNavigate = jest.fn() as any;
    const appNavigation = { navigate: jest.fn() } as any;

    const { result } = renderHook(() => useHomeNavigationHandlers(homeNavigate, appNavigation));

    result.current.onPressCategory({ id: 'c1', label: 'Cat' } as any);

    expect(mockNavigateToHomeSubcategories).toHaveBeenCalledWith(homeNavigate, {
      categoryId: 'c1',
      title: 'Cat',
    });
  });

  it('routes notifications press to Notifications via helper', () => {
    const homeNavigate = jest.fn() as any;
    const appNavigation = { navigate: jest.fn() } as any;

    const { result } = renderHook(() => useHomeNavigationHandlers(homeNavigate, appNavigation));

    result.current.onPressNotifications();

    expect(mockNavigateToNotifications).toHaveBeenCalledWith(appNavigation);
  });
});

