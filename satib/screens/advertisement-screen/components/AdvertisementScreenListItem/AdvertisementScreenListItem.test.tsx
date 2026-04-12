import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { ADVERTISEMENT_CARD_SPEC_SAMPLES } from '../../advertisementCardStatusSpec';
import { ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU } from '../../advertisementScreenViewTestDefaults';
import { AdvertisementScreenListItem } from './AdvertisementScreenListItem';

const noopId = (_id: string) => undefined;

describe('AdvertisementScreenListItem', () => {
  it('invokes onPressListingProduct when the listing title is pressed', () => {
    const item = ADVERTISEMENT_CARD_SPEC_SAMPLES[0]!;
    const onPressListingProduct = jest.fn();
    const { getByText } = renderWithRestyle(
      <AdvertisementScreenListItem
        item={item}
        listItemActionsCopy={ADVERTISEMENT_LIST_ITEM_ACTIONS_COPY_RU}
        onPressAdvertise={noopId}
        onPressEdit={noopId}
        onPressDelete={noopId}
        onPressMore={noopId}
        onPressListingProduct={onPressListingProduct}
      />,
    );

    fireEvent.press(getByText(item.title));

    expect(onPressListingProduct).toHaveBeenCalledTimes(1);
    expect(onPressListingProduct).toHaveBeenCalledWith(item);
  });
});
