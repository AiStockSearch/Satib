/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import AdvertisementScreen from './Advertisement.connected';
import {
  trackSearchModalClose,
  trackSearchModalLoadMore,
  trackSearchModalOpen,
  trackSearchModalQueryChange,
  trackSearchModalSelect,
} from '@/utils/searchModalAnalytics';

let capturedProps: any;

jest.mock('@/screens/advertisement-screen/Advertisement.screen', () => ({
  AdvertisementScreenView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
}));

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

jest.mock('@/utils/searchModalAnalytics', () => ({
  trackSearchModalOpen: jest.fn(),
  trackSearchModalQueryChange: jest.fn(),
  trackSearchModalSelect: jest.fn(),
  trackSearchModalLoadMore: jest.fn(),
  trackSearchModalClose: jest.fn(),
}));

describe('Advertisement.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes localized header, filter label and mock items', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <AdvertisementScreen />
      </LinguiProvider>
    );

    expect(capturedProps.headerTitle).toBe('Мои объявления');
    expect(capturedProps.filterLabel).toBe('Сортировать по');
    expect(capturedProps.filterDescription).toBe('Новые');
    expect(capturedProps.items).toHaveLength(10);
    expect(capturedProps.items[0].id).toBe('ad-45');
    expect(capturedProps.listHasMore).toBe(true);
    expect(capturedProps.listRef).toBeDefined();
    expect(typeof capturedProps.onListLoadMore).toBe('function');
    expect(capturedProps.cartCount).toBe(5);
  });

  it('updates sort key and filter label after selecting sorting option', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <AdvertisementScreen />
      </LinguiProvider>
    );

    expect(capturedProps.filterLabel).toBe('Сортировать по');
    expect(capturedProps.filterDescription).toBe('Новые');
    expect(capturedProps.items[0].id).toBe('ad-45');

    act(() => {
      capturedProps.onSelectSorting('old');
    });

    expect(capturedProps.filterDescription).toBe('Старые');
    expect(capturedProps.items[0].id).toBe('ad-1');
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <AdvertisementScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('navigates to Profile when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);

    render(
      <LinguiProvider>
        <AdvertisementScreen />
      </LinguiProvider>
    );

    capturedProps.onPressBack();
    expect(mockNavigate).toHaveBeenCalledWith('Profile');
  });

  it('opens remote search modal and tracks analytics', () => {
    jest.useFakeTimers();
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <AdvertisementScreen />
      </LinguiProvider>
    );

    act(() => {
      capturedProps.onPressSearch();
      jest.runAllTimers();
    });

    expect(capturedProps.searchModalVisible).toBe(true);
    expect(trackSearchModalOpen).toHaveBeenCalledWith({
      modalId: 'advertisement-brand-search',
      mode: 'single',
      source: 'remote',
    });
    expect(capturedProps.searchModalItems.length).toBeGreaterThan(0);
    jest.useRealTimers();
  });

  it('latest-only guard ignores stale responses for search query', () => {
    jest.useFakeTimers();
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <AdvertisementScreen />
      </LinguiProvider>
    );

    act(() => {
      capturedProps.onSearchModalQueryChange('ap');
      capturedProps.onSearchModalQueryChange('xi');
      jest.runAllTimers();
    });

    expect(capturedProps.searchModalQuery).toBe('xi');
    expect(
      capturedProps.searchModalItems.every((x: { label: string }) => String(x.label).toLowerCase().includes('xi'))
    ).toBe(true);
    expect(trackSearchModalQueryChange).toHaveBeenCalledWith({
      modalId: 'advertisement-brand-search',
      queryLength: 2,
      source: 'remote',
    });
    jest.useRealTimers();
  });

  it('tracks select/load-more/close analytics for search modal', () => {
    jest.useFakeTimers();
    mockCanGoBack.mockReturnValue(true);

    render(
      <LinguiProvider>
        <AdvertisementScreen />
      </LinguiProvider>
    );

    act(() => {
      capturedProps.onPressSearch();
      jest.runAllTimers();
      capturedProps.onSearchModalLoadMore();
      capturedProps.onSearchModalSelect(['brand-1']);
      capturedProps.onCloseSearchModal();
    });

    expect(trackSearchModalLoadMore).toHaveBeenCalled();
    expect(trackSearchModalSelect).toHaveBeenCalledWith({
      modalId: 'advertisement-brand-search',
      itemId: 'brand-1',
      mode: 'single',
      selectedCount: 1,
    });
    expect(trackSearchModalClose).toHaveBeenCalledWith({
      modalId: 'advertisement-brand-search',
      reason: 'single_select',
    });
    jest.useRealTimers();
  });
});
