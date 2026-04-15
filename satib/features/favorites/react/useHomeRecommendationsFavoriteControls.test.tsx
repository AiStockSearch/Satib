import { act, renderHook } from '@testing-library/react-native';

import { uiLogInfo } from '@/core/logger';
import { useHomeRecommendationsFavoriteControls } from '@/features/favorites';

jest.mock('@/core/logger', () => {
  const actual = jest.requireActual('@/core/logger') as typeof import('@/core/logger');
  return {
    ...actual,
    uiLogInfo: jest.fn(),
  };
});

jest.mock('@/core/react/contexts/FamousContext', () => ({
  useFamous: () => ({
    state: { pinnedPaymosIds: ['r1'], paymos: [] },
    actions: {},
  }),
}));

const mockToggleFavoriteFromListingCard = jest.fn();

jest.mock('@/features/favorites/react/useFavoriteCommands', () => ({
  useFavoriteCommands: () => ({ toggleFavoriteFromListingCard: mockToggleFavoriteFromListingCard }),
}));

describe('useHomeRecommendationsFavoriteControls', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('does not log ui.action when favoriteToggleAnalytics is omitted', () => {
    const { result } = renderHook(() =>
      useHomeRecommendationsFavoriteControls({
        addFavoriteA11yLabel: 'Добавить',
        removeFavoriteA11yLabel: 'Убрать',
      }),
    );

    act(() => {
      result.current.onToggle({ id: 'r9', title: 'R9', subtitle: 's', priceText: '' });
    });

    expect(uiLogInfo).not.toHaveBeenCalled();
    expect(mockToggleFavoriteFromListingCard).toHaveBeenCalled();
  });

  it('returns pinned check + signature from Famous state', () => {
    const { result } = renderHook(() =>
      useHomeRecommendationsFavoriteControls({
        addFavoriteA11yLabel: 'Добавить в избранное',
        removeFavoriteA11yLabel: 'Убрать из избранного',
      }),
    );

    expect(result.current.isPinned('r1')).toBe(true);
    expect(result.current.isPinned('r2')).toBe(false);
    expect(result.current.pinnedListSignature).toBe('r1');
  });

  it('logs and delegates toggle on valid item id', () => {
    const { result } = renderHook(() =>
      useHomeRecommendationsFavoriteControls({
        addFavoriteA11yLabel: 'Добавить',
        removeFavoriteA11yLabel: 'Убрать',
        favoriteToggleAnalytics: { screen: 'Home', target: 'FavoriteButton' },
      }),
    );

    act(() => {
      result.current.onToggle({ id: 'r2', title: 'R2', subtitle: 'sub', priceText: '' });
    });

    expect(uiLogInfo).toHaveBeenCalledWith(
      'ui.action',
      expect.objectContaining({
        actionId: 'home.favorite.toggle',
        screen: 'Home',
        target: 'FavoriteButton',
        itemId: 'r2',
      }),
    );
    expect(mockToggleFavoriteFromListingCard).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'r2' }),
    );
  });
});
