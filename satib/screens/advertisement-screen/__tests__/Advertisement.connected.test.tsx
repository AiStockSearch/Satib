/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';

import { EventBus } from '@/core/events';
import { AppCoreProvider } from '@/core/react/AppCoreProvider';
import { APP_ROUTER } from '@/constants/ROUTER';
import { buildDetailsParamsFromCard } from '@/navigation/addons/buildDetailsParams';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import { appRestyleThemeLight } from '@/theme/restyleTheme';

import AdvertisementScreen from '../Advertisement.connected';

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
  const eventBus = new EventBus();
  return render(
    <AppRestyleProvider forcedScheme='light'>
      <LinguiProvider>
        <AppCoreProvider eventBus={eventBus}>
          <AdvertisementScreen />
        </AppCoreProvider>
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
    expect(capturedProps.statusFilterBadgeCount).toBe(0);
    expect(capturedProps.listFooterTotalPrefix).toBe('Всего объявлений:');
    expect(capturedProps.screenBg).toBe(appRestyleThemeLight.colors.advertisementScreenCanvas);
    expect(capturedProps.listItemActionsCopy.advertiseActive).toBe('Рекламировать');
    expect(capturedProps.myAdsEmptyStateCopy.emptyTitle).toBe('Пока нет объявлений');
    expect(capturedProps.modalsChromeCopy.deactivateTitle).toBe('Деактивировать объявление?');
  });

  it('header badge reflects active status filter: 0 for «Все», 1 for a concrete status', () => {
    mockCanGoBack.mockReturnValue(true);
    renderConnected();
    expect(capturedProps.statusFilterBadgeCount).toBe(0);
    act(() => {
      capturedProps.onSelectStatusListItem?.('active');
    });
    expect(capturedProps.statusFilterBadgeCount).toBe(1);
    act(() => {
      capturedProps.onSelectStatusListItem?.('all');
    });
    expect(capturedProps.statusFilterBadgeCount).toBe(0);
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

  it('reset clears search, status and sets relevant sort (no API sort param)', () => {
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

    expect(capturedProps.filterDescription).toBe('Релевантные');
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
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Profile);
  });

  it('onPressListingProduct navigates to Details with buildDetailsParamsFromCard', () => {
    mockCanGoBack.mockReturnValue(true);
    renderConnected();
    const first = capturedProps.items[0];
    expect(first).toBeDefined();

    act(() => {
      capturedProps.onPressListingProduct(first);
    });

    expect(mockNavigate).toHaveBeenCalledWith(
      APP_ROUTER.Details,
      buildDetailsParamsFromCard({
        itemId: first.id,
        title: first.title,
        price: { priceText: first.priceText },
      }),
    );
  });

  // Brand SearchableListModal удалена: поиск теперь по названию через text field в filter bar.
});
