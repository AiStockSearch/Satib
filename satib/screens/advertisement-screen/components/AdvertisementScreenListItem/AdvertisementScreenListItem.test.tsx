import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { APP_ROUTER } from '@/constants/ROUTER';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { ADVERTISEMENT_CARD_SPEC_SAMPLES } from '../../advertisementCardStatusSpec';
import { ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU } from '../../advertisementScreenViewTestDefaults';
import { AdvertisementScreenListItem } from './AdvertisementScreenListItem';

const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
    canGoBack: () => false,
  }),
}));

const noopId = (_id: string) => undefined;

describe('AdvertisementScreenListItem', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it('opens Details via APP_ROUTER when the listing title is pressed', () => {
    const item = ADVERTISEMENT_CARD_SPEC_SAMPLES[0]!;
    const { getByText } = renderWithRestyle(
      <AdvertisementScreenListItem
        item={item}
        listItemActionsCopy={ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU}
        onPressAdvertise={noopId}
        onPressEdit={noopId}
        onPressDelete={noopId}
        onPressMore={noopId}
      />,
    );

    fireEvent.press(getByText(item.title));

    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Details, {
      itemId: item.id,
      title: item.title,
      priceHint: item.priceText ? { kind: 'unknown', text: item.priceText } : undefined,
    });
  });
});
