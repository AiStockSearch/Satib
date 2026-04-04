import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { ListingDetailsAskSectionFooter } from './ListingDetailsAskSectionFooter';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

describe('ListingDetailsAskSectionFooter', () => {
  it('renders meta line and calls leave review', () => {
    const onLeave = jest.fn();
    const { getByTestId, getByText } = renderWithRestyle(
      <ListingDetailsAskSectionFooter
        listingMetaLine='№ 99 • мета'
        leaveReviewLabel='Оставить отзыв'
        onPressLeaveReview={onLeave}
      />
    );
    expect(getByText('№ 99 • мета')).toBeTruthy();
    fireEvent.press(getByTestId('listing-leave-review'));
    expect(onLeave).toHaveBeenCalledTimes(1);
  });
});
