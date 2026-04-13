import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { AppRestyleProvider } from '@/theme';

import { AdvertisementCard } from './AdvertisementCard';
import { ADVERTISEMENT_CARD_COPY_RU } from './advertisementCardCopyRu';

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
    const { getByTestId, getByText, queryByTestId } = renderCard(
      <AdvertisementCard
        copy={ADVERTISEMENT_CARD_COPY_RU}
        item={{ ...baseItem, status: 'active' }}
        onPressAdvertise={onPressAdvertise}
        onPressEdit={() => undefined}
        onPressDelete={() => undefined}
        onPressMore={onPressMore}
      />
    );

    expect(getByTestId('advertisement-card-ad-100')).toBeTruthy();
    expect(getByText(baseItem.title)).toBeTruthy();
    expect(getByText(ADVERTISEMENT_CARD_COPY_RU.advertiseCta)).toBeTruthy();
    expect(queryByTestId('advertisement-title-ad-100')).toBeNull();

    fireEvent.press(getByTestId('advertisement-more-ad-100'));
    fireEvent.press(getByText(ADVERTISEMENT_CARD_COPY_RU.advertiseCta));
    expect(onPressMore).toHaveBeenCalledWith('ad-100');
    expect(onPressAdvertise).toHaveBeenCalledWith('ad-100');
  });

  it('calls onPressTitle with item when title is pressed', () => {
    const onPressTitle = jest.fn();
    const { getByTestId } = renderCard(
      <AdvertisementCard
        copy={ADVERTISEMENT_CARD_COPY_RU}
        item={{ ...baseItem, status: 'active' }}
        onPressAdvertise={() => undefined}
        onPressEdit={() => undefined}
        onPressDelete={() => undefined}
        onPressMore={() => undefined}
        onPressTitle={onPressTitle}
      />
    );

    fireEvent.press(getByTestId('advertisement-title-ad-100'));
    expect(onPressTitle).toHaveBeenCalledTimes(1);
    expect(onPressTitle).toHaveBeenCalledWith(expect.objectContaining({ id: 'ad-100', title: baseItem.title }));
  });

  it('renders moderation actions and calls edit/delete', () => {
    const onPressEdit = jest.fn();
    const onPressDelete = jest.fn();
    const { getByTestId, queryByText, getByText } = renderCard(
      <AdvertisementCard
        copy={ADVERTISEMENT_CARD_COPY_RU}
        item={{ ...baseItem, id: 'ad-200', status: 'moderation' }}
        onPressAdvertise={() => undefined}
        onPressEdit={onPressEdit}
        onPressDelete={onPressDelete}
        onPressMore={() => undefined}
      />
    );

    expect(getByText(ADVERTISEMENT_CARD_COPY_RU.moderationBadge)).toBeTruthy();
    expect(queryByText(ADVERTISEMENT_CARD_COPY_RU.advertiseCta)).toBeNull();

    fireEvent.press(getByText(ADVERTISEMENT_CARD_COPY_RU.editCta));
    fireEvent.press(getByTestId('advertisement-delete-ad-200'));
    expect(onPressEdit).toHaveBeenCalledWith('ad-200');
    expect(onPressDelete).toHaveBeenCalledWith('ad-200');
  });
});
