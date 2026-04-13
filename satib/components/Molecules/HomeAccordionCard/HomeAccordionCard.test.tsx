import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { HomeAccordionCard } from './HomeAccordionCard';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

const item = {
  id: 'a1',
  title: 'T1',
  subtitle: 'S1',
};

describe('HomeAccordionCard', () => {
  it('renders pressable with stable testID', () => {
    const { getByTestId } = renderWithRestyle(<HomeAccordionCard item={item} onPressItem={() => undefined} />);

    expect(getByTestId('home-accordion-item-a1')).toBeTruthy();
  });

  it('renders title and subtitle', () => {
    const { getByText } = renderWithRestyle(<HomeAccordionCard item={item} onPressItem={() => undefined} />);

    expect(getByText('T1')).toBeTruthy();
    expect(getByText('S1')).toBeTruthy();
  });

  it('calls onPressItem with item', () => {
    const onPressItem = jest.fn();
    const { getByTestId } = renderWithRestyle(<HomeAccordionCard item={item} onPressItem={onPressItem} />);

    fireEvent.press(getByTestId('home-accordion-item-a1'));
    expect(onPressItem).toHaveBeenCalledTimes(1);
    expect(onPressItem).toHaveBeenCalledWith(item);
  });
});
