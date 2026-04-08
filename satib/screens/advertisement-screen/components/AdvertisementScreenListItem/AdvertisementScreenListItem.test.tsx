import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { APP_ROUTER } from '@/constants/ROUTER';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { ADVERTISEMENT_CARD_SPEC_SAMPLES } from '../../advertisementCardStatusSpec';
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
        onPressAdvertise={noopId}
        onPressEdit={noopId}
        onPressDelete={noopId}
        onPressMore={noopId}
      />,
    );

    fireEvent.press(getByText(item.title));

    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith(APP_ROUTER.Details, { itemId: item.id });
  });
});
