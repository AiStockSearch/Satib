/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import { appRestyleThemeLight } from '@/theme/restyleTheme';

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

jest.mock('@/utils/searchModalAnalytics', () => ({
  trackSearchModalOpen: jest.fn(),
  trackSearchModalQueryChange: jest.fn(),
  trackSearchModalSelect: jest.fn(),
  trackSearchModalLoadMore: jest.fn(),
  trackSearchModalClose: jest.fn(),
}));

function renderConnected() {
  return render(
    <AppRestyleProvider forcedScheme='light'>
      <LinguiProvider>
        <AdvertisementScreen />
      </LinguiProvider>
    </AppRestyleProvider>
  );
}

describe('Advertisement.connected', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes localized header, filter label and mock items', () => {
    mockCanGoBack.mockReturnValue(true);

    renderConnected();

    expect(capturedProps.headerTitle).toBe('Мои объявления');
    expect(capturedProps.filterLabel).toBe('Сортировать по');
    expect(capturedProps.filterDescription).toBe('Новые');
    expect(capturedProps.items).toHaveLength(10);
    expect(capturedProps.items[0].id).toBe('ad-45');
    expect(capturedProps.listHasMore).toBe(true);
    expect(capturedProps.listRef).toBeDefined();
    expect(typeof capturedProps.onListLoadMore).toBe('function');
    expect(capturedProps.cartCount).toBe(5);
    expect(capturedProps.screenBg).toBe(appRestyleThemeLight.colors.advertisementScreenCanvas);
  });

  it('updates sort key and filter label after selecting sorting option', () => {
    mockCanGoBack.mockReturnValue(true);

    renderConnected();

    expect(capturedProps.filterLabel).toBe('Сортировать по');
    expect(capturedProps.filterDescription).toBe('Новые');
    expect(capturedProps.items[0].id).toBe('ad-45');

    act(() => {
      capturedProps.onSelectSorting('old');
    });

    expect(capturedProps.filterDescription).toBe('Старые');
    expect(capturedProps.items[0].id).toBe('ad-1');
  });

  it('reset clears search, status and restores default sort label', () => {
    mockCanGoBack.mockReturnValue(true);

    renderConnected();

    act(() => {
      capturedProps.onTitleSearchChange('iphone');
      capturedProps.onSelectSorting('old');
    });
    expect(capturedProps.filterDescription).toBe('Старые');
    expect(capturedProps.titleSearchValue).toBe('iphone');

    act(() => {
      capturedProps.onSelectSorting('reset');
    });

    expect(capturedProps.filterDescription).toBe('Новые');
    expect(capturedProps.titleSearchValue).toBe('');
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    renderConnected();

    capturedProps.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('navigates to Profile when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);

    renderConnected();

    capturedProps.onPressBack();
    expect(mockNavigate).toHaveBeenCalledWith('Profile');
  });

  // Brand SearchableListModal удалена: поиск теперь по названию через text field в filter bar.
});
