/// <reference types="jest" />

import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { AdvertisementScreenView } from '../Advertisement.screen';
import type { AdvertisementItemModel, AdvertisementViewProps } from '@/types/advertisementScreen.types';

import {
  ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU,
  ADVERTISEMENT_MODALS_CHROME_COPY_RU,
  ADVERTISEMENT_MY_ADS_EMPTY_STATE_COPY_RU,
} from '../advertisementScreenViewTestDefaults';
import { getCtaButtonSizeTokens } from '@/components/Molecules/CtaButton/ctaButtonSizeTokens';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

jest.mock('@/components/Modal/AdvertisementTitleSearchModal', () => ({
  AdvertisementTitleSearchModal: () => null,
}));

jest.mock('@/components/Modal/AdvertisementSortModal', () => ({
  AdvertisementSortModal: () => null,
}));

jest.mock('@/wrapper/AppHeader', () => {
  const React = require('react');
  const { View, Pressable, Text } = require('react-native');
  return {
    AppHeader: ({
      title,
      canGoBack,
      onPressBack,
    }: {
      title: string;
      canGoBack?: boolean;
      onPressBack?: () => void;
    }) => (
      <View testID='advertisement-mock-header'>
        {canGoBack ? (
          <Pressable accessibilityRole='button' accessibilityLabel='Назад' onPress={onPressBack}>
            <Text>back</Text>
          </Pressable>
        ) : null}
        <Text>{title}</Text>
      </View>
    ),
  };
});

jest.mock('@/components/Modal/SearchableListModal', () => {
  const React = require('react');
  const { Pressable, View } = require('react-native');
  return {
    SearchableListModal: ({
      visible,
      onClose,
      onChangeSelection,
    }: {
      visible: boolean;
      onClose: () => void;
      onChangeSelection?: (ids: string[]) => void;
    }) =>
      visible
        ? React.createElement(
            View,
            { testID: 'search-modal-mock' },
            React.createElement(Pressable, { testID: 'search-modal-mock-close', onPress: onClose }),
            React.createElement(Pressable, { testID: 'search-modal-mock-select-apple', onPress: () => onChangeSelection?.(['brand-1']) })
          )
        : null,
  };
});

jest.mock('@/components/Modal/ActivePromotionsModal', () => {
  const React = require('react');
  const { Pressable, View } = require('react-native');
  return {
    ActivePromotionsModal: ({
      visible,
      onClose,
    }: {
      visible: boolean;
      onClose: () => void;
    }) =>
      visible
        ? React.createElement(
            View,
            { testID: 'active-promotions-modal-mock' },
            React.createElement(Pressable, { testID: 'active-promotions-modal-mock-close', onPress: onClose })
          )
        : null,
  };
});

jest.mock('@/components/Modal/ActionModal', () => {
  return {
    ActionModal: () => null,
  };
});

jest.mock('@/components/Modal/ListingActionsModal', () => {
  return {
    ListingActionsModal: () => null,
  };
});

jest.mock('@/components/Modal/AdvertisementStatusesModal', () => {
  return {
    AdvertisementStatusesModal: () => null,
  };
});

jest.mock('@/screens/advertisement-screen/components/AdvertisementScreenListItem', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    AdvertisementScreenListItem: ({ item }: { item: { title: string } }) => React.createElement(Text, null, item.title),
  };
});

function buildProps(overrides: Partial<AdvertisementViewProps> = {}): AdvertisementViewProps {
  const items: AdvertisementItemModel[] = [
    {
      id: 'ad-1',
      title: 'Test ad',
      priceText: '100 сум',
      locationText: 'Tashkent',
      status: 'active',
      statusText: 'Active',
      counts: { views: 1, likes: 0, calls: 0, messages: 0 },
    },
  ];

  return {
    screenBg: appRestyleThemeLight.colors.advertisementScreenCanvas,
    headerTitle: 'Мои объявления',
    statusFilterBadgeCount: 0,
    listFooterTotalPrefix: 'Всего объявлений:',
    filterLabel: 'Сортировать по',
    filterDescription: 'Новые',
    sortOptions: [
      { id: 'new', label: 'Новые' },
      { id: 'old', label: 'Старые' },
    ],
    selectedSortId: 'new',
    titleSearchValue: '',
    onTitleSearchChange: jest.fn(),
    titleSearchModalVisible: false,
    onOpenTitleSearchModal: jest.fn(),
    onCloseTitleSearchModal: jest.fn(),
    sortModalVisible: false,
    onOpenSortModal: jest.fn(),
    onCloseSortModal: jest.fn(),
    adListSearchPlaceholder: 'Название или город',
    listItemActionsCopy: ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU,
    myAdsEmptyStateCopy: ADVERTISEMENT_MY_ADS_EMPTY_STATE_COPY_RU,
    modalsChromeCopy: ADVERTISEMENT_MODALS_CHROME_COPY_RU,
    items,
    onPressBack: jest.fn(),
    onSelectSorting: jest.fn(),
    onPressAdvertise: jest.fn(),
    onPressEdit: jest.fn(),
    onPressDelete: jest.fn(),
    onPressMore: jest.fn(),
    onPressListingProduct: jest.fn(),
    onPressHeaderStatus: jest.fn(),
    ...overrides,
  };
}

describe('AdvertisementScreenView', () => {
  it('renders list footer with item count', () => {
    const { getByText } = render(
      <LinguiProvider>
        <AdvertisementScreenView {...buildProps()} />
      </LinguiProvider>
    );

    expect(getByText('Всего объявлений: 1')).toBeTruthy();
    expect(getByText('Test ad')).toBeTruthy();
  });

  it('invokes onOpenSortModal, search change and onOpenTitleSearchModal from filter bar', () => {
    const onOpenSortModal = jest.fn();
    const onOpenTitleSearchModal = jest.fn();
    const onTitleSearchChange = jest.fn();

    const { getByTestId, rerender } = render(
      <LinguiProvider>
        <AdvertisementScreenView
          {...buildProps({ onOpenSortModal, onOpenTitleSearchModal, onTitleSearchChange })}
        />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('advertisement-sort-open'));
    expect(onOpenSortModal).toHaveBeenCalledTimes(1);

    fireEvent.press(getByTestId('advertisement-search-modal-trigger'));
    expect(onOpenTitleSearchModal).toHaveBeenCalledTimes(1);

    rerender(
      <LinguiProvider>
        <AdvertisementScreenView
          {...buildProps({
            onOpenSortModal,
            onOpenTitleSearchModal,
            onTitleSearchChange,
            titleSearchValue: 'i',
          })}
        />
      </LinguiProvider>
    );

    fireEvent.changeText(getByTestId('advertisement-filter-search-input'), 'iphone');
    expect(onTitleSearchChange).toHaveBeenCalledWith('iphone');
  });

  it('invokes onPressBack from header', () => {
    const onPressBack = jest.fn();

    const { getByLabelText } = render(
      <LinguiProvider>
        <AdvertisementScreenView {...buildProps({ onPressBack })} />
      </LinguiProvider>
    );

    fireEvent.press(getByLabelText('Назад'));
    expect(onPressBack).toHaveBeenCalledTimes(1);
  });

  it('uses shared toolbar button shape token for sort trigger', () => {
    const shape = getCtaButtonSizeTokens('m');
    const { getByTestId } = render(
      <LinguiProvider>
        <AdvertisementScreenView {...buildProps()} />
      </LinguiProvider>
    );

    expect(getByTestId('advertisement-sort-open')).toHaveStyle({
      height: shape.height,
      borderRadius: shape.borderRadius,
    });
  });
});
