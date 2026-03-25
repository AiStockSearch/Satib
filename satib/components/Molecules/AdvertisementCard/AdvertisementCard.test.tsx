/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

import { AdvertisementCard } from './AdvertisementCard';

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

function renderCard(ui: React.ReactElement) {
  return render(<AppRestyleProvider forcedScheme='light'>{ui}</AppRestyleProvider>);
}

const baseItem = {
  id: 'ad-100',
  title: 'Ноутбук',
  priceText: '100 000 ₸',
  locationText: 'Астана',
  activeText: 'Активно 1 день',
  counts: { views: 100, likes: 20, messages: 3, comments: 2, saves: 7 },
} as const;

describe('AdvertisementCard', () => {
  it('renders active card and calls more/advertise actions', () => {
    const onPressMore = jest.fn();
    const onPressAdvertise = jest.fn();
    const { getByTestId, getByText } = renderCard(
      <AdvertisementCard
        item={{ ...baseItem, status: 'active' }}
        onPressAdvertise={onPressAdvertise}
        onPressEdit={() => undefined}
        onPressDelete={() => undefined}
        onPressMore={onPressMore}
      />
    );

    expect(getByTestId('advertisement-card-ad-100')).toBeTruthy();
    expect(getByText('Ноутбук')).toBeTruthy();
    expect(getByText('Рекламировать')).toBeTruthy();

    fireEvent.press(getByTestId('advertisement-more-ad-100'));
    fireEvent.press(getByTestId('advertisement-advertise-ad-100'));
    expect(onPressMore).toHaveBeenCalledWith('ad-100');
    expect(onPressAdvertise).toHaveBeenCalledWith('ad-100');
  });

  it('renders moderation actions and calls edit/delete', () => {
    const onPressEdit = jest.fn();
    const onPressDelete = jest.fn();
    const { getByTestId, queryByTestId, getByText } = renderCard(
      <AdvertisementCard
        item={{ ...baseItem, id: 'ad-200', status: 'moderation' }}
        onPressAdvertise={() => undefined}
        onPressEdit={onPressEdit}
        onPressDelete={onPressDelete}
        onPressMore={() => undefined}
      />
    );

    expect(getByText('На модерации')).toBeTruthy();
    expect(queryByTestId('advertisement-advertise-ad-200')).toBeNull();

    fireEvent.press(getByTestId('advertisement-edit-ad-200'));
    fireEvent.press(getByTestId('advertisement-delete-ad-200'));
    expect(onPressEdit).toHaveBeenCalledWith('ad-200');
    expect(onPressDelete).toHaveBeenCalledWith('ad-200');
  });
});
