/// <reference types="jest" />

import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { AdvertisementScreenView } from './Advertisement.screen';
import type { AdvertisementItemModel, AdvertisementViewProps } from '@/types/advertisementScreen.types';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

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

jest.mock('@/components/Modal/SortingModal', () => {
  const React = require('react');
  const { Pressable, View } = require('react-native');
  return {
    SortingModal: ({
      visible,
      onClose,
      onSelect,
    }: {
      visible: boolean;
      onClose: () => void;
      onSelect: (id: string) => void;
    }) =>
      visible
        ? React.createElement(
            View,
            { testID: 'sorting-modal-mock' },
            React.createElement(Pressable, { testID: 'sorting-modal-mock-close', onPress: onClose }),
            React.createElement(Pressable, { testID: 'sorting-modal-mock-select-old', onPress: () => onSelect('old') })
          )
        : null,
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
    screenBg: '#F2F3F5',
    headerTitle: 'Мои объявления',
    cartCount: 0,
    filterLabel: 'Все',
    items,
    onPressBack: jest.fn(),
    onPressFilter: jest.fn(),
    onPressSearch: jest.fn(),
    onPressAdvertise: jest.fn(),
    onPressEdit: jest.fn(),
    onPressDelete: jest.fn(),
    onPressMore: jest.fn(),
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

  it('invokes onPressFilter and onPressSearch from filter bar', () => {
    const onPressFilter = jest.fn();
    const onPressSearch = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <AdvertisementScreenView {...buildProps({ onPressFilter, onPressSearch })} />
      </LinguiProvider>
    );

    fireEvent.press(getByTestId('advertisement-filter'));
    fireEvent.press(getByTestId('advertisement-search'));

    expect(onPressFilter).toHaveBeenCalledTimes(1);
    expect(onPressSearch).toHaveBeenCalledTimes(1);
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

  it('wires sorting modal callbacks', () => {
    const onCloseSortingModal = jest.fn();
    const onSelectSorting = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <AdvertisementScreenView
          {...buildProps({
            sortingModalVisible: true,
            onCloseSortingModal,
            onSelectSorting,
          })}
        />
      </LinguiProvider>
    );

    expect(getByTestId('sorting-modal-mock')).toBeTruthy();

    fireEvent.press(getByTestId('sorting-modal-mock-close'));
    fireEvent.press(getByTestId('sorting-modal-mock-select-old'));

    expect(onCloseSortingModal).toHaveBeenCalledTimes(1);
    expect(onSelectSorting).toHaveBeenCalledWith('old');
  });

  it('wires search modal callbacks', () => {
    const onCloseSearchModal = jest.fn();
    const onSearchModalSelect = jest.fn();

    const { getByTestId } = render(
      <LinguiProvider>
        <AdvertisementScreenView
          {...buildProps({
            searchModalVisible: true,
            onCloseSearchModal,
            onSearchModalSelect,
            searchModalItems: [{ id: 'brand-1', label: 'Apple' }],
          })}
        />
      </LinguiProvider>
    );

    expect(getByTestId('search-modal-mock')).toBeTruthy();
    fireEvent.press(getByTestId('search-modal-mock-close'));
    fireEvent.press(getByTestId('search-modal-mock-select-apple'));
    expect(onCloseSearchModal).toHaveBeenCalledTimes(1);
    expect(onSearchModalSelect).toHaveBeenCalledWith(['brand-1']);
  });
});
