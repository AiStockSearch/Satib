/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { chatsApi } from '@/api/chats';
import { APP_ROUTER } from '@/constants/ROUTER';

import { DetailsMapScreen } from '../DetailsMap.connected';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

jest.mock('@react-navigation/native', () => {
  const R = require('react');
  return {
    useFocusEffect: (cb: () => (() => void) | void) => {
      R.useEffect(() => {
        return cb() ?? undefined;
      }, []);
    },
  };
});

jest.mock('react-native-maps', () => {
  const React = require('react');
  const { View, Pressable } = require('react-native');
  const MapView = React.forwardRef((props: { children?: React.ReactNode }, ref: React.Ref<unknown>) => {
    React.useImperativeHandle(ref, () => ({
      animateCamera: jest.fn(),
    }));
    return <View testID='map-view'>{props.children}</View>;
  });
  return {
    __esModule: true,
    default: MapView,
    Marker: (props: { onPress?: () => void; children?: React.ReactNode }) => (
      <Pressable testID='map-marker' onPress={props.onPress}>
        {props.children}
      </Pressable>
    ),
  };
});

jest.mock('@/hooks/useBottomTabsVisibility', () => ({
  useBottomTabsVisibility: () => ({ hideBottomTabs: jest.fn(), showBottomTabs: jest.fn() }),
}));

jest.mock('@/wrapper/AppHeader', () => ({
  AppHeader: () => null,
}));

jest.mock('@/components/Molecules/AppImage', () => ({
  AppImage: () => null,
}));

jest.mock('@/components/Organisms/ListingImageGalleryModal', () => ({
  ListingImageGalleryModal: () => null,
}));

jest.mock('@/components/Molecules/HomeOfferCard/PressableLoveIsSvg', () => ({
  PressableLoveIsSvg: () => null,
}));

jest.mock('@/components/Molecules/ListingPromoPill', () => ({
  ListingPromoPill: () => null,
}));

jest.mock('@/components/Molecules/MapPriceBubbleMarker', () => ({
  MAP_PRICE_BUBBLE_MARKER_ANCHOR: { x: 0.5, y: 1 },
  MapPriceBubbleMarker: () => null,
}));

const mockSetSelectedId = jest.fn();
let mockSelectedId: string | null = 'a';
let mockStreamState = {
  streamMode: true,
  streamItems: [
    { id: 'a', priceLabel: '1 000', title: 'A' },
    { id: 'b', priceLabel: '2 000', title: 'B' },
  ],
  markers: [
    { id: 'a', displayLat: 55, displayLng: 37, baseLat: 55, baseLng: 37 },
    { id: 'b', displayLat: 55.0001, displayLng: 37.0001, baseLat: 55, baseLng: 37 },
  ],
  isInitLoading: false,
  error: null as string | null,
};
const mockCurrentItem = { id: 'a', priceLabel: '1 000', title: 'A', address: 'Addr', imageUris: [] };
jest.mock('@/api/ads/favoritesApi', () => ({
  favoritesApi: {
    check: jest.fn().mockResolvedValue({ isFavorite: false }),
    add: jest.fn().mockResolvedValue(undefined),
    remove: jest.fn().mockResolvedValue(undefined),
  },
}));

jest.mock('@/api/chats', () => ({
  chatsApi: {
    createChat: jest.fn().mockResolvedValue({ chatId: 'c1' }),
  },
}));

jest.mock('../hooks/useDetailsMapListingsStream', () => ({
  useDetailsMapListingsStream: () => ({
    streamMode: mockStreamState.streamMode,
    streamItems: mockStreamState.streamItems,
    markers: mockStreamState.markers,
    selectedId: mockSelectedId,
    setSelectedId: mockSetSelectedId,
    isInitLoading: mockStreamState.isInitLoading,
    error: mockStreamState.error,
    currentItem: mockCurrentItem,
  }),
}));

const mockPrefetch = jest.fn().mockResolvedValue(undefined);
const mockRefetch = jest.fn().mockResolvedValue(undefined);
const mockUseDetailsMapCard = jest.fn();
let mockCardState: {
  card: undefined;
  isLoading: boolean;
  error: Error | null;
  refetch: typeof mockRefetch;
  prefetchCard: typeof mockPrefetch;
} = {
  card: undefined,
  isLoading: false,
  error: null,
  refetch: mockRefetch,
  prefetchCard: mockPrefetch,
};
jest.mock('../hooks/useDetailsMapCard', () => ({
  useDetailsMapCard: (id: string | null) => mockUseDetailsMapCard(id),
}));

const mockCanGoBack = jest.fn(() => true);
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();
const mockCreateChat = chatsApi.createChat as jest.MockedFunction<typeof chatsApi.createChat>;

describe('DetailsMapScreen (stream mode)', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    mockSelectedId = 'a';
    mockStreamState = {
      streamMode: true,
      streamItems: [
        { id: 'a', priceLabel: '1 000', title: 'A' },
        { id: 'b', priceLabel: '2 000', title: 'B' },
      ],
      markers: [
        { id: 'a', displayLat: 55, displayLng: 37, baseLat: 55, baseLng: 37 },
        { id: 'b', displayLat: 55.0001, displayLng: 37.0001, baseLat: 55, baseLng: 37 },
      ],
      isInitLoading: false,
      error: null,
    };
    mockSetSelectedId.mockReset();
    mockSetSelectedId.mockImplementation((id: string | null) => {
      mockSelectedId = id;
    });
    mockPrefetch.mockClear();
    mockRefetch.mockClear();
    mockCreateChat.mockClear();
    mockNavigate.mockClear();
    mockUseDetailsMapCard.mockReset();
    mockCardState = {
      card: undefined,
      isLoading: false,
      error: null,
      refetch: mockRefetch,
      prefetchCard: mockPrefetch,
    };
    mockUseDetailsMapCard.mockImplementation(() => mockCardState);
  });

  function renderScreen(paramsOverride?: Partial<Record<string, unknown>>) {
    return render(
      <QueryClientProvider client={queryClient}>
        <DetailsMapScreen
          navigation={{ canGoBack: mockCanGoBack, goBack: mockGoBack, navigate: mockNavigate } as any}
          route={
            {
              params: {
                itemId: 'a',
                title: 'T',
                latitude: 55,
                longitude: 37,
                address: 'Addr',
                source: 'search',
                query: { query: 'q', sortBy: 'views:desc' },
                ...paramsOverride,
              },
            } as any
          }
        />
      </QueryClientProvider>
    );
  }

  it('does not render prev/next stream navigation controls', () => {
    renderScreen();
    expect(screen.queryByText('Назад')).toBeNull();
    expect(screen.queryByText('Вперед')).toBeNull();
  });

  it('prefetches card by initially selected id on mount', async () => {
    renderScreen();
    await waitFor(() => {
      expect(mockPrefetch).toHaveBeenCalledWith('a');
    });
  });

  it('renders a marker per stream marker and selects on marker press', () => {
    const view = renderScreen();
    const markers = screen.getAllByTestId('map-marker');
    expect(markers).toHaveLength(2);
    fireEvent.press(markers[1]!);
    expect(mockSetSelectedId).toHaveBeenCalledWith('b');
    view.rerender(
      <QueryClientProvider client={queryClient}>
        <DetailsMapScreen
          navigation={{ canGoBack: mockCanGoBack, goBack: mockGoBack, navigate: mockNavigate } as any}
          route={
            {
              params: {
                itemId: 'a',
                title: 'T',
                latitude: 55,
                longitude: 37,
                address: 'Addr',
                source: 'search',
                query: { query: 'q', sortBy: 'views:desc' },
              },
            } as any
          }
        />
      </QueryClientProvider>,
    );
    expect(mockUseDetailsMapCard).toHaveBeenCalledWith('b');
    expect(mockPrefetch).toHaveBeenCalledWith('b');
  });

  it('renders empty-state hint when stream has no markers', () => {
    mockStreamState.markers = [];
    mockStreamState.streamItems = [];
    renderScreen();
    expect(screen.getByText('Ничего не найдено на карте')).toBeTruthy();
  });

  it('shows card loading placeholder when mapCard is loading', () => {
    mockCardState = { ...mockCardState, isLoading: true };
    renderScreen();
    expect(screen.getByTestId('details-map-card-loading-placeholder')).toBeTruthy();
  });

  it('shows error with retry and triggers refetch', () => {
    mockCardState = { ...mockCardState, error: new Error('boom') };
    renderScreen();
    expect(screen.getByText('boom')).toBeTruthy();
    fireEvent.press(screen.getByTestId('details-map-card-retry'));
    expect(mockRefetch).toHaveBeenCalled();
  });

  it('in stream mode ignores route existingChatId and creates chat for selected item', async () => {
    renderScreen({ existingChatId: 'legacy-chat-id' });
    fireEvent.press(screen.getByText('Написать'));
    await waitFor(() => {
      expect(mockCreateChat).toHaveBeenCalledWith('a');
    });
    expect(mockNavigate).toHaveBeenCalledWith(
      APP_ROUTER.Chats,
      expect.objectContaining({
        screen: APP_ROUTER.ChatDialog,
        params: expect.objectContaining({
          chatId: 'c1',
          listingId: 'a',
        }),
      }),
    );
  });
});
